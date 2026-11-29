"use client";

import React, { useEffect, useRef } from "react";

/**
 * Cards drifting inward along an Archimedean spiral behind the hero copy.
 * Pure canvas, no dependencies. Freezes on a still frame when the visitor
 * prefers reduced motion, and pauses while the hero is off screen.
 */
type Props = { images: string[] };

type Loaded = { img: HTMLImageElement; ready: boolean };

const TURNS = 3.2;
const CARD_W = 150;
const CARD_H = 200;
const RADIUS = 18;
const SPEED = 0.012; // spiral lengths per second

export default function SpiralHeroCanvas({ images }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loaded: Loaded[] = images.map((src) => {
      const img = new Image();
      const entry: Loaded = { img, ready: false };
      img.onload = () => { entry.ready = true; };
      img.src = src;
      return entry;
    });

    let w = 0, h = 0, dpr = 1, raf = 0, last = 0, t = 0, visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // u in [0,1): 0 = outer edge, 1 = centre
    const point = (u: number, maxR: number) => {
      const theta = u * TURNS * Math.PI * 2;
      const r = maxR * (1 - u);
      return { x: r * Math.cos(theta), y: r * Math.sin(theta) * 0.62, r, theta };
    };

    const drawCard = (entry: Loaded, x: number, y: number, s: number, a: number, rot: number) => {
      const cw = CARD_W * s, ch = CARD_H * s;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -ch / 2, cw, ch, RADIUS * s);
      ctx.fillStyle = "#e9e5e0";
      ctx.fill();
      if (entry.ready) {
        ctx.clip();
        const { naturalWidth: iw, naturalHeight: ih } = entry.img;
        const target = cw / ch, ratio = iw / (ih || 1);
        const sw = ratio > target ? ih * target : iw;
        const sh = ratio > target ? ih : iw / target;
        ctx.drawImage(entry.img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, -cw / 2, -ch / 2, cw, ch);
      }
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = a * 0.6;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -ch / 2, cw, ch, RADIUS * s);
      ctx.strokeStyle = "rgba(0,0,0,0.08)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    const COUNT = 22;
    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!reduced) t += dt * SPEED;
      ctx.clearRect(0, 0, w, h);
      const maxR = Math.hypot(w, h) * 0.62;
      const cx = w / 2, cy = h / 2;
      const items = [];
      for (let i = 0; i < COUNT; i++) {
        const u = (i / COUNT + t) % 1;
        const p = point(u, maxR);
        const s = 0.35 + (1 - u) * 1.05;
        const a = Math.min(1, u * 6) * Math.min(1, (1 - u) * 1.4 + 0.15) * (u > 0.82 ? (1 - u) / 0.18 : 1);
        items.push({ u, x: cx + p.x, y: cy + p.y, s, a, rot: Math.sin(p.theta) * 0.08, entry: loaded[i % loaded.length] });
      }
      items.sort((a, b) => b.u - a.u); // centre first, outer cards on top
      for (const it of items) if (it.a > 0.01) drawCard(it.entry, it.x, it.y, it.s, it.a, it.rot);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    const onResize = () => { resize(); if (reduced) requestAnimationFrame(frame); };
    window.addEventListener("resize", onResize);
    // repaint once images arrive when not animating
    if (reduced) loaded.forEach((l) => l.img.addEventListener("load", () => requestAnimationFrame(frame)));

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduced) { last = 0; raf = requestAnimationFrame(frame); }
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
