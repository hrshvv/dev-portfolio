"use client";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockSfx() {
  getAudioContext();
}

/**
 * Subtle tactile tick when hovering over buttons or links.
 */
export function playHoverSound() {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.018);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.022, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.024);
}

/**
 * Crisp micro-click for general button and link presses.
 */
export function playClickSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(560, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.028);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.032);
}

function playNoiseBurst(
  ctx: AudioContext,
  startTime: number,
  duration: number,
  filterFreq: number,
  q: number,
  peakGain: number
) {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    // Exponentially decaying white noise for a crisp mechanical transient
    const env = Math.pow(1 - i / sampleCount, 2.5);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(filterFreq, startTime);
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peakGain, startTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(startTime);
  source.stop(startTime + duration);
}

/**
 * Tactile mechanical wall-switch snap when turning light mode ON.
 */
export function playLightOnSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Stage 1: Subtle rocker pre-travel tick
  playNoiseBurst(ctx, now, 0.012, 1800, 1.8, 0.14);

  // Stage 2: Bright, crisp plastic latch snap + housing thump
  playNoiseBurst(ctx, now + 0.016, 0.026, 2900, 1.5, 0.32);

  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = "sine";
  body.frequency.setValueAtTime(220, now + 0.015);
  body.frequency.exponentialRampToValueAtTime(75, now + 0.042);
  bodyGain.gain.setValueAtTime(0.14, now + 0.015);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
  body.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  body.start(now + 0.015);
  body.stop(now + 0.048);
}

/**
 * Tactile mechanical wall-switch clack when turning dark mode ON (lights OFF).
 */
export function playLightOffSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Stage 1: Subtle rocker pre-travel tick
  playNoiseBurst(ctx, now, 0.012, 1400, 1.8, 0.13);

  // Stage 2: Deeper, muted plastic clack + heavier housing thump
  playNoiseBurst(ctx, now + 0.016, 0.028, 1750, 1.6, 0.28);

  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = "sine";
  body.frequency.setValueAtTime(165, now + 0.015);
  body.frequency.exponentialRampToValueAtTime(55, now + 0.048);
  bodyGain.gain.setValueAtTime(0.16, now + 0.015);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  body.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  body.start(now + 0.015);
  body.stop(now + 0.052);
}
