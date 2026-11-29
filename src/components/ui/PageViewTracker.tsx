"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    fetch("/api/track", {
      method: "POST",
      keepalive: true,
    }).catch(() => {
      // Non-blocking analytics
    });
  }, [pathname]);

  return null;
}
