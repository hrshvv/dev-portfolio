import type { InsightsData } from "@/lib/analytics";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RotatingQuote } from "@/components/ui/RotatingQuote";

interface InsightsProps {
  data: InsightsData;
}

function getOrdinalSuffix(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function buildSmoothPath(values: number[], maxValue: number): string {
  const width = 700;
  const padX = 10;
  const topY = 18;
  const bottomY = 136;
  const usableWidth = width - padX * 2;
  const usableHeight = bottomY - topY;
  const safeMax = Math.max(maxValue, 1);

  if (values.length === 0) {
    return `M ${padX} ${bottomY} L ${width - padX} ${bottomY}`;
  }

  const points = values.map((val, idx) => {
    const x =
      values.length === 1
        ? width / 2
        : padX + (idx / (values.length - 1)) * usableWidth;
    const y = bottomY - (val / safeMax) * usableHeight;
    return { x, y };
  });

  if (points.length === 1) {
    return `M ${padX} ${points[0].y} L ${width - padX} ${points[0].y}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.max(topY, Math.min(bottomY, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.max(topY, Math.min(bottomY, p2.y - (p3.y - p1.y) / 6));

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(
      1
    )} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

function ChangeBadge({ pct }: { pct: number | null }) {
  if (pct === null) {
    return <span className="text-xs text-zinc-500">—</span>;
  }
  const isUp = pct >= 0;
  return (
    <span
      className={`text-xs font-medium ${
        isUp
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-rose-600 dark:text-rose-400"
      }`}
    >
      {isUp ? "▲" : "▼"} {Math.abs(pct)}%
    </span>
  );
}

export function Insights({ data }: InsightsProps) {
  const viewValues = data.series.map((d) => d.views);
  const visitorValues = data.series.map((d) => d.visitors);
  const maxY = Math.max(...viewValues, ...visitorValues, 1);

  const viewsPath = buildSmoothPath(viewValues, maxY);
  const visitorsPath = buildSmoothPath(visitorValues, maxY);

  return (
    <MotionSection
      id="insights"
      className="border-t border-zinc-200/80 py-14 dark:border-zinc-800/60"
    >
      {/* Header Row */}
      <div className="flex items-end justify-between gap-4">
        <SectionHeading eyebrow="Analytics" title="Insights" />
        <span className="mb-8 text-xs text-zinc-500 dark:text-zinc-400">
          {data.isConfigured ? "Last 7 days" : "Analytics pending setup"}
        </span>
      </div>

      {/* Main Analytics Card */}
      <div className="rounded-2xl border border-zinc-200 bg-white/80 p-5 sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-900/20">
        {/* Top Stat Boxes */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-5 py-4 dark:border-zinc-800/80 dark:bg-zinc-950/60">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Visitors</p>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <span className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                {data.visitors.toLocaleString()}
              </span>
              <ChangeBadge pct={data.visitorsChangePct} />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-5 py-4 dark:border-zinc-800/80 dark:bg-zinc-950/60">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Views</p>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <span className="text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                {data.views.toLocaleString()}
              </span>
              <ChangeBadge pct={data.viewsChangePct} />
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 flex items-center gap-5 text-xs text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-3 rounded-full bg-blue-500" />
            <span>Visitors</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-3 rounded-full bg-zinc-900 dark:bg-zinc-100" />
            <span>Views</span>
          </div>
        </div>

        {/* Smooth Dual-Line SVG Chart */}
        <div className="mt-3 h-40 w-full">
          <svg
            viewBox="0 0 700 150"
            preserveAspectRatio="none"
            aria-label="Visitors and views over the last 7 days"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            {/* Views Line */}
            <path
              d={viewsPath}
              className="stroke-zinc-900 dark:stroke-zinc-50"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Visitors Line (Blue) */}
            <path
              d={visitorsPath}
              stroke="#3b82f6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Quote + Visitor Counter Card */}
      <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 md:grid-cols-[1fr_240px] dark:border-zinc-800/80 dark:bg-zinc-900/20">
        <RotatingQuote />

        <div className="flex items-center justify-center border-t border-zinc-200 p-6 md:border-t-0 md:border-l dark:border-zinc-800/80">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            You are the{" "}
            <span className="font-semibold text-zinc-900 tabular-nums dark:text-zinc-100">
              {data.totalVisitors.toLocaleString()}
            </span>
            <sup className="ml-0.5 text-[10px]">
              {getOrdinalSuffix(data.totalVisitors)}
            </sup>{" "}
            visitor
          </p>
        </div>
      </div>
    </MotionSection>
  );
}
