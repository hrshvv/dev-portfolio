"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { profile } from "@/data/profile";

export type PreviewKind =
  | "github"
  | "linkedin"
  | "twitter"
  | "mail"
  | "resume"
  | "home";

interface LinkPreviewProps {
  kind: PreviewKind;
  imageSrc?: string;
  align?: "left" | "center" | "right";
  children: ReactNode;
}

const DEFAULT_PREVIEW_IMAGES: Record<PreviewKind, string> = {
  twitter: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795971158/Screenshot_2026-11-29_222154_qzyzxa.png",
  github: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795971240/Screenshot_2026-11-29_222349_ziuixt.png",
  linkedin: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795971191/Screenshot_2026-11-29_222254_uwlrao.png",
  mail: "/images/previews/mail.svg",
  resume: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795971293/Screenshot_2026-11-29_222440_v0o9t1.png",
  home: "/images/previews/home.png",
};

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

function getPreviewMeta(kind: PreviewKind): { title: string; subtitle: string } {
  switch (kind) {
    case "twitter":
      return { title: "@_hrshv on X", subtitle: "x.com" };
    case "github":
      return {
        title: `${profile.githubUsername} on GitHub`,
        subtitle: "github.com",
      };
    case "linkedin":
      return { title: `${profile.name} on LinkedIn`, subtitle: "linkedin.com" };
    case "mail":
      return { title: "Send an email", subtitle: profile.email };
    case "resume":
      return { title: `${profile.name} — Resume`, subtitle: "drive.google.com" };
    case "home":
      return { title: `${profile.name} — Portfolio`, subtitle: "/" };
  }
}

function MiniMockup({ kind }: { kind: PreviewKind }) {
  switch (kind) {
    case "twitter":
      return (
        <div className="flex h-full flex-col justify-between bg-zinc-950">
          <div className="h-9 w-full bg-linear-to-r from-zinc-800 via-zinc-700 to-zinc-800" />
          <div className="flex flex-1 flex-col justify-between px-2.5 pb-2">
            <div className="-mt-4 flex items-end justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-zinc-950 bg-zinc-800 font-mono text-[9px] font-bold text-zinc-100">
                {initials}
              </div>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[8px] font-semibold text-zinc-950">
                Follow
              </span>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-zinc-100">
                {profile.name}
              </p>
              <p className="text-[8px] text-zinc-400">
                @_hrshv · {profile.role}
              </p>
            </div>
            <div className="flex gap-2 text-[8px] text-zinc-500">
              <span>
                <strong className="text-zinc-200">128</strong> Following
              </span>
              <span>
                <strong className="text-zinc-200">420</strong> Followers
              </span>
            </div>
          </div>
        </div>
      );

    case "github":
      return (
        <div className="flex h-full flex-col justify-between bg-[#0d1117] p-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 font-mono text-[9px] font-bold text-zinc-100">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold text-zinc-100">
                {profile.name}
              </p>
              <p className="truncate font-mono text-[8px] text-zinc-400">
                @{profile.githubUsername}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-0.5 py-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-[1px] ${
                  i % 5 === 0
                    ? "bg-emerald-400"
                    : i % 3 === 0
                      ? "bg-emerald-700"
                      : i % 2 === 0
                        ? "bg-emerald-900"
                        : "bg-zinc-800"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-1.5">
            <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[8px] text-zinc-300">
              retriev
            </span>
            <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[8px] text-zinc-300">
              nexdocs
            </span>
          </div>
        </div>
      );

    case "linkedin":
      return (
        <div className="flex h-full flex-col justify-between bg-zinc-950">
          <div className="h-9 w-full bg-linear-to-r from-sky-900/80 via-blue-900/60 to-zinc-900" />
          <div className="flex flex-1 flex-col justify-between px-2.5 pb-2">
            <div className="-mt-4 flex items-end justify-between">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-zinc-950 bg-sky-600 font-mono text-[9px] font-bold text-white">
                {initials}
              </div>
              <span className="rounded-full border border-sky-500/50 bg-sky-500/15 px-2 py-0.5 text-[8px] font-semibold text-sky-300">
                Connect
              </span>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-zinc-100">
                {profile.name}
              </p>
              <p className="truncate text-[8px] text-zinc-400">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>
        </div>
      );

    case "mail":
      return (
        <div className="flex h-full flex-col justify-between bg-zinc-950 p-2.5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5">
            <span className="font-mono text-[9px] font-semibold text-zinc-200">
              New Message
            </span>
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
            </div>
          </div>
          <div className="space-y-1 text-[8px]">
            <p className="truncate text-zinc-400">
              To: <span className="text-zinc-200">{profile.email}</span>
            </p>
            <div className="h-1.5 w-3/4 rounded bg-zinc-800" />
            <div className="h-1.5 w-1/2 rounded bg-zinc-800/70" />
          </div>
          <div className="flex justify-end">
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[8px] font-medium text-emerald-300">
              Send →
            </span>
          </div>
        </div>
      );

    case "resume":
      return (
        <div className="flex h-full flex-col justify-between bg-zinc-900 p-2.5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5">
            <div>
              <p className="text-[10px] font-bold text-zinc-100">
                {profile.name}
              </p>
              <p className="text-[8px] text-zinc-400">{profile.role}</p>
            </div>
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[8px] text-zinc-300">
              PDF
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded bg-zinc-800" />
            <div className="h-1.5 w-5/6 rounded bg-zinc-800" />
            <div className="h-1.5 w-4/6 rounded bg-zinc-800/80" />
            <div className="h-1.5 w-3/4 rounded bg-zinc-800/60" />
          </div>
        </div>
      );

    case "home":
      return (
        <div className="flex h-full flex-col justify-between bg-zinc-950 p-2.5">
          <div className="h-8 w-full rounded-md bg-linear-to-r from-emerald-900/50 via-zinc-900 to-sky-900/50" />
          <div className="-mt-4 flex items-center gap-2 px-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-zinc-950 bg-zinc-800 font-mono text-[9px] font-bold text-zinc-100">
              {initials}
            </div>
            <div className="pt-2">
              <p className="text-[10px] font-semibold text-zinc-100">
                {profile.name}
              </p>
              <p className="text-[8px] text-zinc-400">{profile.brand}</p>
            </div>
          </div>
          <div className="flex gap-1">
            <span className="h-1.5 w-10 rounded-full bg-zinc-800" />
            <span className="h-1.5 w-8 rounded-full bg-zinc-800" />
          </div>
        </div>
      );
  }
}

export function LinkPreview({
  kind,
  imageSrc,
  align = "center",
  children,
}: LinkPreviewProps) {
  const { title, subtitle } = getPreviewMeta(kind);
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const resolvedImageSrc = imageSrc ?? DEFAULT_PREVIEW_IMAGES[kind];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX);
    y.set(relY * 0.4);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const alignClass =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <div
      className="group/preview relative inline-flex"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <div
        role="tooltip"
        className={`pointer-events-none invisible absolute bottom-full z-50 mb-3 w-56 origin-bottom translate-y-1.5 scale-95 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-out group-hover/preview:visible group-hover/preview:translate-y-0 group-hover/preview:scale-100 group-hover/preview:opacity-100 group-focus-within/preview:visible group-focus-within/preview:translate-y-0 group-focus-within/preview:scale-100 group-focus-within/preview:opacity-100 ${alignClass}`}
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
          className="rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-2xl ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-white/10"
        >
          <div className="relative h-24 w-full overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            {resolvedImageSrc && !imgFailed ? (
              <img
                src={resolvedImageSrc}
                alt={title}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <MiniMockup kind={kind} />
            )}
          </div>
          <div className="px-2 pt-2 pb-1">
            <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
            </p>
            <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
              {subtitle}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
