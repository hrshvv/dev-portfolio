"use client";

import { useState, type MouseEvent } from "react";
import type { DailyMetric } from "@/lib/analytics";

interface InsightsChartProps {
  series: DailyMetric[];
}

const CHART_WIDTH = 700;
const CHART_HEIGHT = 150;
const PAD_X = 10;
const TOP_Y = 18;
const BOTTOM_Y = 136;

function getPoints(values: number[], maxValue: number) {
  const usableWidth = CHART_WIDTH - PAD_X * 2;
  const usableHeight = BOTTOM_Y - TOP_Y;
  const safeMax = Math.max(maxValue, 1);

  return values.map((val, idx) => {
    const x =
      values.length <= 1
        ? CHART_WIDTH / 2
        : PAD_X + (idx / (values.length - 1)) * usableWidth;
    const y = BOTTOM_Y - (val / safeMax) * usableHeight;
    return { x, y };
  });
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) {
    return `M ${PAD_X} ${BOTTOM_Y} L ${CHART_WIDTH - PAD_X} ${BOTTOM_Y}`;
  }

  if (points.length === 1) {
    return `M ${PAD_X} ${points[0].y} L ${CHART_WIDTH - PAD_X} ${points[0].y}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.max(TOP_Y, Math.min(BOTTOM_Y, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.max(TOP_Y, Math.min(BOTTOM_Y, p2.y - (p3.y - p1.y) / 6));

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(
      1
    )} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function InsightsChart({ series }: InsightsChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const viewValues = series.map((d) => d.views);
  const visitorValues = series.map((d) => d.visitors);
  const maxY = Math.max(...viewValues, ...visitorValues, 1);

  const viewPoints = getPoints(viewValues, maxY);
  const visitorPoints = getPoints(visitorValues, maxY);

  const viewsPath = buildSmoothPath(viewPoints);
  const visitorsPath = buildSmoothPath(visitorPoints);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (series.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const padRatio = PAD_X / CHART_WIDTH;
    const normalized = Math.max(
      0,
      Math.min(1, (relX - padRatio) / (1 - padRatio * 2))
    );
    const idx =
      series.length === 1
        ? 0
        : Math.round(normalized * (series.length - 1));
    setHoverIndex(idx);
  }

  const activeMetric = hoverIndex !== null ? series[hoverIndex] : null;
  const activeViewPt = hoverIndex !== null ? viewPoints[hoverIndex] : null;
  const activeVisitorPt =
    hoverIndex !== null ? visitorPoints[hoverIndex] : null;

  const leftPct = activeViewPt ? (activeViewPt.x / CHART_WIDTH) * 100 : 0;
  const flipRight = leftPct > 65;

  return (
    <div
      className="relative mt-3 h-40 w-full cursor-crosshair select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverIndex(null)}
    >
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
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

      {/* Hover Crosshair, Active Dots & Tooltip */}
      {activeMetric && activeViewPt && activeVisitorPt && (
        <>
          {/* Vertical Crosshair */}
          <div
            aria-hidden="true"
            style={{ left: `${leftPct}%` }}
            className="pointer-events-none absolute top-2 bottom-2 w-px -translate-x-1/2 border-l border-dashed border-zinc-400/70 dark:border-zinc-600"
          />

          {/* Active Views Dot */}
          <div
            aria-hidden="true"
            style={{
              left: `${leftPct}%`,
              top: `${(activeViewPt.y / CHART_HEIGHT) * 100}%`,
            }}
            className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-zinc-900 shadow-sm dark:border-zinc-950 dark:bg-zinc-50"
          />

          {/* Active Visitors Dot */}
          <div
            aria-hidden="true"
            style={{
              left: `${leftPct}%`,
              top: `${(activeVisitorPt.y / CHART_HEIGHT) * 100}%`,
            }}
            className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-blue-500 shadow-sm dark:border-zinc-950"
          />

          {/* Floating Tooltip */}
          <div
            role="tooltip"
            style={{ left: `${leftPct}%` }}
            className={`pointer-events-none absolute top-0 z-20 w-40 rounded-xl border border-zinc-200 bg-white/95 p-2.5 text-xs shadow-lg backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95 ${
              flipRight ? "-translate-x-[calc(100%+10px)]" : "translate-x-2.5"
            }`}
          >
            <p className="mb-1.5 font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {formatDate(activeMetric.date)}
            </p>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                  Views
                </span>
                <span className="font-mono font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                  {activeMetric.views.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Visitors
                </span>
                <span className="font-mono font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                  {activeMetric.visitors.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
