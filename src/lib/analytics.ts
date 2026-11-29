export interface DailyMetric {
  date: string;
  visitors: number;
  views: number;
}

export interface InsightsData {
  visitors: number;
  views: number;
  visitorsChangePct: number | null;
  viewsChangePct: number | null;
  totalVisitors: number;
  series: DailyMetric[];
  isConfigured: boolean;
}

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return null;
  }

  return { url: url.replace(/\/+$/, ""), token };
}

async function redisPipeline(
  commands: Array<Array<string | number>>
): Promise<Array<{ result?: unknown; error?: string }> | null> {
  const config = getRedisConfig();
  if (!config) return null;

  const res = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(2500),
  });

  if (!res.ok) {
    throw new Error(`Upstash Redis HTTP ${res.status}`);
  }

  return (await res.json()) as Array<{ result?: unknown; error?: string }>;
}

function getRecentUtcDates(count: number): string[] {
  const dates: string[] = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i)
    );
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

const DAILY_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

export async function recordPageView(visitorId: string): Promise<boolean> {
  const config = getRedisConfig();
  if (!config) return false;

  const today = new Date().toISOString().slice(0, 10);
  const viewsKey = `analytics:views:${today}`;
  const visitorsKey = `analytics:visitors:${today}`;

  await redisPipeline([
    ["INCR", viewsKey],
    ["EXPIRE", viewsKey, DAILY_TTL_SECONDS],
    ["PFADD", visitorsKey, visitorId],
    ["EXPIRE", visitorsKey, DAILY_TTL_SECONDS],
    ["PFADD", "analytics:visitors:all", visitorId],
  ]);

  return true;
}

function computeChangePct(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export async function getInsightsData(): Promise<InsightsData> {
  const dates = getRecentUtcDates(14);
  const emptySeries: DailyMetric[] = dates.slice(7).map((date) => ({
    date,
    visitors: 0,
    views: 0,
  }));

  if (!getRedisConfig()) {
    return {
      visitors: 0,
      views: 0,
      visitorsChangePct: null,
      viewsChangePct: null,
      totalVisitors: 0,
      series: emptySeries,
      isConfigured: false,
    };
  }

  try {
    const commands: Array<Array<string | number>> = [
      ...dates.map((d) => ["GET", `analytics:views:${d}`]),
      ...dates.map((d) => ["PFCOUNT", `analytics:visitors:${d}`]),
      ["PFCOUNT", "analytics:visitors:all"],
    ];

    const results = await redisPipeline(commands);
    if (!results || results.length < dates.length * 2 + 1) {
      throw new Error("Unexpected Redis pipeline response");
    }

    const dailyViews = dates.map((_, idx) =>
      Number(results[idx]?.result ?? 0) || 0
    );
    const dailyVisitors = dates.map((_, idx) =>
      Number(results[dates.length + idx]?.result ?? 0) || 0
    );
    const totalVisitors =
      Number(results[dates.length * 2]?.result ?? 0) || 0;

    const prevViews = dailyViews.slice(0, 7).reduce((a, b) => a + b, 0);
    const currViews = dailyViews.slice(7).reduce((a, b) => a + b, 0);
    const prevVisitors = dailyVisitors.slice(0, 7).reduce((a, b) => a + b, 0);
    const currVisitors = dailyVisitors.slice(7).reduce((a, b) => a + b, 0);

    const series: DailyMetric[] = dates.slice(7).map((date, idx) => ({
      date,
      views: dailyViews[7 + idx],
      visitors: dailyVisitors[7 + idx],
    }));

    return {
      visitors: currVisitors,
      views: currViews,
      visitorsChangePct: computeChangePct(currVisitors, prevVisitors),
      viewsChangePct: computeChangePct(currViews, prevViews),
      totalVisitors,
      series,
      isConfigured: true,
    };
  } catch {
    return {
      visitors: 0,
      views: 0,
      visitorsChangePct: null,
      viewsChangePct: null,
      totalVisitors: 0,
      series: emptySeries,
      isConfigured: false,
    };
  }
}
