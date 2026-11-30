"use client";

import { useEffect, useRef, useState } from "react";

const NEKO_SPEED = 10;

const NEKO_STYLE = {
  backgroundImage: "url(/images/oneko.gif)",
  imageRendering: "pixelated" as const,
};

const SPRITE_SETS: Record<string, [number, number][]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, -1],
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2],
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3],
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

export function OnekoCat() {
  const nekoRef = useRef<HTMLDivElement>(null);
  const [isSleeping, setIsSleeping] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    const nekoEl = nekoRef.current;
    if (!nekoEl) return;

    const nav = document.querySelector("header nav");
    const navRect = nav?.getBoundingClientRect();
    let nekoPosX = navRect ? Math.max(24, navRect.left - 16) : 32;
    let nekoPosY = navRect ? navRect.top + navRect.height / 2 : 32;
    let mousePosX = nekoPosX;
    let mousePosY = nekoPosY;
    let frameCount = 0;
    let idleTime = 0;
    let idleAnimation: string | null = null;
    let idleAnimationFrame = 0;
    let lastFrameTimestamp = 0;
    let rafId = 0;
    let sleepLocked = false;
    let sleepFrame = 0;

    function setSprite(name: string, frame: number) {
      if (!nekoEl) return;
      const set = SPRITE_SETS[name];
      if (!set) return;
      const sprite = set[frame % set.length];
      nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    }

    function resetIdleAnimation() {
      idleAnimation = null;
      idleAnimationFrame = 0;
    }

    function idle() {
      idleTime += 1;

      if (
        idleTime > 10 &&
        Math.floor(Math.random() * 200) === 0 &&
        idleAnimation === null
      ) {
        const availableIdleAnimations = ["sleeping", "scratchSelf"];
        if (nekoPosX < 32) availableIdleAnimations.push("scratchWallW");
        if (nekoPosY < 32) availableIdleAnimations.push("scratchWallN");
        if (nekoPosX > window.innerWidth - 32)
          availableIdleAnimations.push("scratchWallE");
        if (nekoPosY > window.innerHeight - 32)
          availableIdleAnimations.push("scratchWallS");
        idleAnimation =
          availableIdleAnimations[
            Math.floor(Math.random() * availableIdleAnimations.length)
          ];
      }

      switch (idleAnimation) {
        case "sleeping":
          if (idleAnimationFrame < 8) {
            setSprite("tired", 0);
            break;
          }
          setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
          if (idleAnimationFrame > 192) {
            resetIdleAnimation();
          }
          break;
        case "scratchWallN":
        case "scratchWallS":
        case "scratchWallE":
        case "scratchWallW":
        case "scratchSelf":
          setSprite(idleAnimation, idleAnimationFrame);
          if (idleAnimationFrame > 9) {
            resetIdleAnimation();
          }
          break;
        default:
          setSprite("idle", 0);
          return;
      }
      idleAnimationFrame += 1;
    }

    function frame() {
      if (!nekoEl) return;
      frameCount += 1;

      if (sleepLocked) {
        sleepFrame += 1;
        setSprite("sleeping", Math.floor(sleepFrame / 4));
        return;
      }

      const diffX = nekoPosX - mousePosX;
      const diffY = nekoPosY - mousePosY;
      const distance = Math.hypot(diffX, diffY);

      if (distance < NEKO_SPEED || distance < 48) {
        idle();
        return;
      }

      idleAnimation = null;
      idleAnimationFrame = 0;

      if (idleTime > 1) {
        setSprite("alert", 0);
        idleTime = Math.min(idleTime, 7);
        idleTime -= 1;
        return;
      }

      let direction = "";
      direction += diffY / distance > 0.5 ? "N" : "";
      direction += diffY / distance < -0.5 ? "S" : "";
      direction += diffX / distance > 0.5 ? "W" : "";
      direction += diffX / distance < -0.5 ? "E" : "";
      setSprite(direction, frameCount);

      nekoPosX -= (diffX / distance) * NEKO_SPEED;
      nekoPosY -= (diffY / distance) * NEKO_SPEED;

      nekoPosX = Math.min(Math.max(16, nekoPosX), window.innerWidth - 16);
      nekoPosY = Math.min(Math.max(16, nekoPosY), window.innerHeight - 16);

      nekoEl.style.left = `${nekoPosX - 16}px`;
      nekoEl.style.top = `${nekoPosY - 16}px`;
    }

    function onAnimationFrame(timestamp: number) {
      if (!lastFrameTimestamp) {
        lastFrameTimestamp = timestamp;
      }
      if (timestamp - lastFrameTimestamp > 100) {
        lastFrameTimestamp = timestamp;
        frame();
      }
      rafId = window.requestAnimationFrame(onAnimationFrame);
    }

    function onMouseMove(event: globalThis.MouseEvent) {
      mousePosX = event.clientX;
      mousePosY = event.clientY;
    }

    function onClick() {
      sleepLocked = !sleepLocked;
      sleepFrame = 0;
      setIsSleeping(sleepLocked);
      if (sleepLocked) {
        setSprite("sleeping", 0);
      } else {
        idleTime = 1;
        setSprite("alert", 0);
      }
    }

    nekoEl.style.left = `${nekoPosX - 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;
    setSprite("idle", 0);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    nekoEl.addEventListener("click", onClick);
    rafId = window.requestAnimationFrame(onAnimationFrame);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      nekoEl.removeEventListener("click", onClick);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={nekoRef}
      role="button"
      tabIndex={0}
      aria-label={isSleeping ? "Wake her up" : "Make her sleep"}
      className="group fixed z-60 hidden h-8 w-8 cursor-pointer md:block"
      style={NEKO_STYLE}
    >
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-zinc-200 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800 opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-200"
      >
        {isSleeping ? "Wake her up" : "Make her sleep"}
      </span>
    </div>
  );
}
