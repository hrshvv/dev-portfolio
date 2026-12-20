"use client";

import { useEffect } from "react";
import { playClickSound, playHoverSound, unlockSfx } from "@/lib/sfx";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, input[type="submit"]';

function isDisabled(el: HTMLElement): boolean {
  return (
    el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true"
  );
}

export function SoundEffects() {
  useEffect(() => {
    let lastHovered: Element | null = null;

    function handlePointerOver(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const interactive = e.target.closest(INTERACTIVE_SELECTOR);

      if (!interactive) {
        lastHovered = null;
        return;
      }

      if (interactive === lastHovered) return;
      lastHovered = interactive;

      if (
        interactive instanceof HTMLElement &&
        !isDisabled(interactive) &&
        interactive.dataset.sfx !== "none"
      ) {
        playHoverSound();
      }
    }

    function handleMouseOut(e: MouseEvent) {
      if (!lastHovered) return;
      const related = e.relatedTarget;
      if (!(related instanceof Element) || !lastHovered.contains(related)) {
        lastHovered = null;
      }
    }

    function handleClick(e: MouseEvent) {
      unlockSfx();
      if (!(e.target instanceof Element)) return;
      const interactive = e.target.closest(INTERACTIVE_SELECTOR);
      if (!(interactive instanceof HTMLElement)) return;
      if (isDisabled(interactive)) return;

      const mode = interactive.dataset.sfx;
      if (mode === "none" || mode === "theme") return;

      playClickSound();
    }

    function handleUnlock() {
      unlockSfx();
    }

    document.addEventListener("pointerdown", handleUnlock, { passive: true });
    document.addEventListener("keydown", handleUnlock, { passive: true });
    document.addEventListener("mouseover", handlePointerOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("click", handleClick, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", handleUnlock);
      document.removeEventListener("keydown", handleUnlock);
      document.removeEventListener("mouseover", handlePointerOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
