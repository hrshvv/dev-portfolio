"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { profile } from "@/data/profile";
import Lanyard from "./Lanyard";

interface LanyardOverlayProps {
  open: boolean;
  onClose: () => void;
}

const LANYARD_CARD_PHOTO =
  "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797787020/Curly-Haired_Man_Under_Night_Lights_i3txhj.png";

function buildFrontCard(photo: HTMLImageElement | null): string {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Background
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#09090b");
  grad.addColorStop(1, "#18181b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle grid
  ctx.strokeStyle = "rgba(255,255,255,0.045)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Top brand & status
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.arc(96, 220, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#a1a1aa";
  ctx.font = "600 30px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(profile.brand.toUpperCase(), 126, 231);

  ctx.textAlign = "right";
  ctx.fillStyle = "#71717a";
  ctx.fillText("DEV PASS · 2026", w - 84, 231);
  ctx.textAlign = "left";

  // Circular photo frame
  const photoCx = w / 2;
  const photoCy = 620;
  const photoR = 320;
  ctx.save();
  ctx.beginPath();
  ctx.arc(photoCx, photoCy, photoR, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = "#27272a";
  ctx.fillRect(photoCx - photoR, photoCy - photoR, photoR * 2, photoR * 2);

  if (photo) {
    const diameter = photoR * 2;
    const scale = Math.max(diameter / photo.width, diameter / photo.height);
    const dw = photo.width * scale;
    const dh = photo.height * scale;
    ctx.drawImage(photo, photoCx - dw / 2, photoCy - dh / 2, dw, dh);
  } else {
    const initials = profile.name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    ctx.fillStyle = "#fafafa";
    ctx.font = "700 180px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials, photoCx, photoCy);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(photoCx, photoCy, photoR, 0, Math.PI * 2);
  ctx.stroke();

  // Name & Role
  ctx.fillStyle = "#fafafa";
  ctx.font = "700 72px system-ui, -apple-system, sans-serif";
  ctx.fillText(profile.name, 84, 1065);

  ctx.fillStyle = "#a1a1aa";
  ctx.font = "500 36px system-ui, -apple-system, sans-serif";
  ctx.fillText(profile.role, 84, 1125);

  // Divider
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 1190);
  ctx.lineTo(w - 84, 1190);
  ctx.stroke();

  // Footer metadata
  ctx.fillStyle = "#71717a";
  ctx.font = "500 28px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(profile.location.toUpperCase(), 84, 1260);
  ctx.fillText(`@${profile.githubUsername}`, 84, 1310);

  // Decorative barcode bars on bottom-right
  ctx.fillStyle = "#e4e4e7";
  const barWidths = [6, 12, 4, 10, 6, 14, 4, 8, 12, 4, 6, 10, 4, 8];
  let bx = w - 84;
  for (let i = barWidths.length - 1; i >= 0; i--) {
    const bw = barWidths[i];
    bx -= bw + 6;
    ctx.fillRect(bx, 1235, bw, 80);
  }

  return canvas.toDataURL("image/png");
}

function buildBackCard(): string {
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#09090b";
  ctx.fillRect(0, 0, w, h);

  // Subtle grid
  ctx.strokeStyle = "rgba(255,255,255,0.045)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Big brand mark
  ctx.fillStyle = "#fafafa";
  ctx.font = "800 140px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText(profile.brand, w / 2, 560);

  ctx.fillStyle = "#10b981";
  ctx.font = "600 32px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("</>", w / 2, 640);

  ctx.fillStyle = "#a1a1aa";
  ctx.font = "500 30px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(profile.email, w / 2, 860);
  ctx.fillText(profile.availability.toUpperCase(), w / 2, 920);

  ctx.textAlign = "left";
  return canvas.toDataURL("image/png");
}

function buildStrapTexture(): string {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#18181b";
  ctx.fillRect(0, 0, w, h);

  // Subtle stitched edges along the strap
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let x = 12; x < w; x += 28) {
    ctx.fillRect(x, 16, 14, 4);
    ctx.fillRect(x, h - 20, 14, 4);
  }

  // Repeating hrsh branding
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const centers = [w * 0.25, w * 0.75];
  for (const cx of centers) {
    ctx.fillStyle = "#fafafa";
    ctx.font = "800 92px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("hrsh", cx, h / 2 + 4);

    // Emerald accent dot between repeats
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(cx + w * 0.25, h / 2, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  return canvas.toDataURL("image/png");
}

export function LanyardOverlay({ open, onClose }: LanyardOverlayProps) {
  const [cards, setCards] = useState<{
    front: string;
    back: string;
    strap: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const back = buildBackCard();
    const strap = buildStrapTexture();
    const photoUrl = LANYARD_CARD_PHOTO || profile.avatarUrl;
    if (!photoUrl) {
      setCards({ front: buildFrontCard(null), back, strap });
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!cancelled) setCards({ front: buildFrontCard(img), back, strap });
    };
    img.onerror = () => {
      if (!cancelled) setCards({ front: buildFrontCard(null), back, strap });
    };
    img.src = photoUrl;

    return () => {
      cancelled = true;
    };
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive 3D developer lanyard"
          data-lenis-prevent
          className="fixed inset-0 z-9999 bg-black/60 backdrop-blur-xs"
        >
          {/* Backdrop click catcher */}
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0"
          />

          {/* Top-right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lanyard"
            className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-zinc-950/80 text-zinc-200 shadow-lg backdrop-blur-md transition-colors hover:bg-zinc-900 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Interactive Lanyard Canvas */}
          <div className="pointer-events-auto relative z-10 h-full w-full">
            {cards && (
              <Lanyard
                frontImage={cards.front}
                backImage={cards.back}
                strapImage={cards.strap}
                cardColor="#09090b"
                strapColor="#18181b"
                finish="matte"
                metal="silver"
                size={0.58}
                strapLength={0.45}
                intro={true}
                interactive={true}
              />
            )}
          </div>

          {/* Bottom Hint */}
          <p className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-zinc-950/75 px-4 py-1.5 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
            Drag to swing · Click card to flip · Esc to close
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
