"use client";

import React, { useEffect, useRef } from "react";

/**
 * Hero spiral: a dense whirl of image cards travelling along an
 * Archimedean spiral (8 turns), oriented to the spiral's tangent, with an
 * intro speed burst and a boost while the page scrolls. The images are
 * repeated across every slot so the spiral is always full edge to edge.
 * Ported from the ceck.app facelift hero (speye-facelift/scripts/hero-canvas.js).
 */
type Props = { images: string[] };

type Rendered = { canvas: HTMLCanvasElement; width: number; height: number };
type Spiral = { points: { x: number; y: number }[]; tangents: { x: number; y: number }[]; size: number; totalLength: number };

const CARD_AREA = 17500;
const CFG = {
  baseVelocity: 0.32,
  fadeIn: 8,
  fadeOut: 8,
  burst: { multiplier: 24, duration: 3200, rampUp: 700 },
  spacing: 1,
  spread: 0.95,
  sizeAttenuation: 0.35,
  cornerRadius: 20,
  turns: 8,
  scrollBoost: 8,
  stageMinSize: 2000,
};
const RAW_STEPS = 16384;
const TWO_PI = Math.PI * 2;

function buildSpiral(turns: number, C: number, steps = 4096): Spiral {
  const raw: { x: number; y: number }[] = [];
  const arc = [0];
  for (let i = 0; i <= RAW_STEPS; i++) {
    const u = i / RAW_STEPS;
    const theta = u * turns * TWO_PI;
    const r = C * (1 - u);
    const pt = { x: r * Math.cos(theta), y: -r * Math.sin(theta) };
    raw.push(pt);
    if (i > 0) arc.push(arc[i - 1] + Math.hypot(pt.x - raw[i - 1].x, pt.y - raw[i - 1].y));
  }
  const totalLength = arc[RAW_STEPS];
  const points = new Array(steps + 1);
  const tangents = new Array(steps + 1);
  let ptr = 0;
  for (let s = 0; s <= steps; s++) {
    const target = (s / steps) * totalLength;
    while (ptr < RAW_STEPS && arc[ptr + 1] < target) ptr++;
    const seg = arc[ptr + 1] - arc[ptr];
    const frac = seg > 0 ? (target - arc[ptr]) / seg : 0;
    const a = raw[ptr];
    const b = raw[Math.min(ptr + 1, RAW_STEPS)];
    points[s] = { x: a.x + (b.x - a.x) * frac, y: a.y + (b.y - a.y) * frac };
    const u = (ptr + frac) / RAW_STEPS;
    const w = u * turns * TWO_PI;
    const r = C * (1 - u);
    const k = turns * TWO_PI;
    const tx = -C * Math.cos(w) - r * Math.sin(w) * k;
    const ty = C * Math.sin(w) - r * Math.cos(w) * k;
    const len = Math.hypot(tx, ty);
    tangents[s] = len > 0 ? { x: tx / len, y: ty / len } : { x: 1, y: 0 };
  }
  return { points, tangents, size: steps, totalLength };
}

const wrap = (min: number, max: number, v: number) => {
  const span = max - min;
  return ((((v - min) % span) + span) % span) + min;
};

function createCard(img: HTMLImageElement, width: number, height: number, radius: number, dpr: number): Rendered {
  const c = document.createElement("canvas");
  c.width = Math.ceil(width * dpr);
  c.height = Math.ceil(height * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  g.beginPath();
  g.roundRect(0, 0, width, height, radius);
  g.clip();
  const target = width / height;
  const ratio = img.naturalWidth / (img.naturalHeight || 1);
  const cw = ratio > target ? img.naturalHeight * target : img.naturalWidth;
  const ch = ratio > target ? img.naturalHeight : img.naturalWidth / target;
  g.drawImage(img, (img.naturalWidth - cw) / 2, (img.naturalHeight - ch) / 2, cw, ch, 0, 0, width, height);
  g.strokeStyle = "rgba(0,0,0,0.12)";
  g.lineWidth = 3;
  g.stroke();
  return { canvas: c, width, height };
}

export default function SpiralHeroCanvas({ images }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || images.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cameraSize = 2500;
    let C = 0.75 * cameraSize;
    let spiral = buildSpiral(CFG.turns, C);
    let viewportW = 0;
    let dpr = 1;

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportW = w;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const nextCam = w > 1920 ? Math.round((w / 1920) * 2500) : 2500;
      if (nextCam !== cameraSize) {
        cameraSize = nextCam;
        C = 0.75 * cameraSize;
        spiral = buildSpiral(CFG.turns, C);
      }
    };
    resize();

    // Fill every slot: the image list repeats around the whole spiral.
    const cardCount = Math.max(10, Math.ceil(spiral.totalLength / 250));
    const slots: (Rendered | null)[] = new Array(cardCount).fill(null);
    images.forEach((src, idx) => {
      const img = new Image();
      img.onload = () => {
        const aspect = 3 / 4;
        const cardH = Math.sqrt(CARD_AREA / aspect);
        const cardW = cardH * aspect;
        const rendered = createCard(img, cardW, cardH, CFG.cornerRadius, dpr);
        for (let s = idx; s < cardCount; s += images.length) slots[s] = rendered;
        if (reduced) requestAnimationFrame(draw);
      };
      img.src = src;
    });

    const state = { offset: 0, burstAt: performance.now(), burst: 1, scrollY: window.scrollY, scrollFast: 0, scrollSlow: 0 };
    const smooth = (curr: number, target: number, dt: number, tau: number) => target + (curr - target) * Math.exp(-dt / tau);
    const tmp = { px: 0, py: 0, tx: 0, ty: 0 };

    const sample = (tNorm: number) => {
      const r = tNorm * spiral.size;
      const idx = Math.min(Math.floor(r), spiral.size - 1);
      const frac = r - idx;
      const p0 = spiral.points[idx], p1 = spiral.points[idx + 1];
      const t0 = spiral.tangents[idx], t1 = spiral.tangents[idx + 1];
      tmp.px = p0.x + (p1.x - p0.x) * frac;
      tmp.py = -(p0.y + (p1.y - p0.y) * frac);
      tmp.tx = t0.x + (t1.x - t0.x) * frac;
      tmp.ty = -(t0.y + (t1.y - t0.y) * frac);
    };

    const draw = () => {
      const P = (Math.max(CFG.stageMinSize, viewportW) * dpr) / cameraSize;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < cardCount; i++) {
        const card = slots[i];
        if (!card) continue;
        const n = wrap(0, 100, state.offset + (i / cardCount - 0.5) * 100 * CFG.spacing);
        sample(n / 100);
        let { px, py } = tmp;
        const dist = Math.hypot(px, py);
        if (CFG.spread !== 1 && dist > 0) {
          const factor = (C * (dist / C) ** (1 / CFG.spread)) / dist;
          px *= factor;
          py *= factor;
        }
        const alpha = n < CFG.fadeIn ? n / CFG.fadeIn : n > 100 - CFG.fadeOut ? (100 - n) / CFG.fadeOut : 1;
        if (alpha < 0.01) continue;
        const rAfter = Math.hypot(px, py);
        const att = Math.min(rAfter / C, 1) ** CFG.sizeAttenuation;
        const angle = Math.atan2(tmp.ty, tmp.tx);
        const vx = Math.cos(angle) * att;
        const vy = Math.sin(angle) * att;
        const sx = cx + px * P;
        const sy = cy + py * P;
        const bound = Math.max(card.width, card.height) * att * P;
        if (sx + bound < 0 || sx - bound > canvas.width || sy + bound < 0 || sy - bound > canvas.height) continue;
        ctx.setTransform(vx * P, vy * P, -vy * P, vx * P, sx, sy);
        ctx.globalAlpha = alpha;
        ctx.drawImage(card.canvas, -card.width / 2, -card.height / 2, card.width, card.height);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const frame = (now: number) => {
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      const o = now - state.burstAt;
      const f = Math.min(o / CFG.burst.duration, 1);
      const h = Math.min(o / CFG.burst.rampUp, 1) ** 2;
      state.burst = 1 - h + (1 + (CFG.burst.multiplier - 1) * (1 - f) ** 2) * h;
      const cur = window.scrollY;
      const vel = dt > 0 ? Math.abs(cur - state.scrollY) / dt : 0;
      state.scrollY = cur;
      if (dt > 0) {
        state.scrollFast = smooth(state.scrollFast, vel, dt, 0.022);
        state.scrollSlow = smooth(state.scrollSlow, state.scrollFast, dt, 0.227);
      }
      const boost = 1 + (state.scrollSlow / 1000) * CFG.scrollBoost;
      state.offset = wrap(0, 100, state.offset + CFG.baseVelocity * boost * state.burst * Math.min(dt, 0.15));
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    };

    if (reduced) requestAnimationFrame(draw);
    else raf = requestAnimationFrame(frame);

    const onResize = () => { resize(); if (reduced) draw(); };
    window.addEventListener("resize", onResize);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [images]);

  return <canvas ref={ref} className="ceck-hero-canvas" aria-hidden="true" />;
}
