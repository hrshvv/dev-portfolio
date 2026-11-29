import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { recordPageView } from "@/lib/analytics";

function getAnonymousVisitorId(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const ua = req.headers.get("user-agent") || "unknown";
  const salt =
    process.env.ANALYTICS_SALT ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.slice(0, 12) ||
    "dev-portfolio";

  return createHash("sha256")
    .update(`${ip}:${ua}:${salt}`)
    .digest("hex")
    .slice(0, 24);
}

export async function POST(req: NextRequest) {
  try {
    const visitorId = getAnonymousVisitorId(req);
    const recorded = await recordPageView(visitorId);
    return NextResponse.json({ ok: true, recorded });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
