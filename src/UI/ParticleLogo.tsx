"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; size: number; phase: number; color: string };

const COLORS = ["#f3e2bd", "#e6cfa3", "#d4b47a", "#e6cfa3", "#c2621b"];

/** The logo, assembled from drifting gold particles that part around the pointer. */
export default function ParticleLogo({ src = "/logo-mask.png", className = "" }: { src?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new Image();
    const pointer = { x: -9999, y: -9999 };
    let dots: Dot[] = [];
    let size = 0;
    let frame = 0;
    let visible = true;
    let loaded = false;

    const build = () => {
      size = Math.round(canvas.clientWidth);
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = off.height = size;
      const octx = off.getContext("2d", { willReadFrequently: true })!;
      octx.drawImage(image, 0, 0, size, size);
      const data = octx.getImageData(0, 0, size, size).data;

      const step = size < 420 ? 2.6 : 3;
      dots = [];
      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          if (data[(Math.floor(y) * size + Math.floor(x)) * 4 + 3] < 90) continue;
          dots.push({
            x: reduced ? x : Math.random() * size,
            y: reduced ? y : Math.random() * size,
            tx: x, ty: y, vx: 0, vy: 0,
            size: 1 + Math.random() * 1.5,
            phase: Math.random() * Math.PI * 2,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
          });
        }
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, size, size);
      for (const d of dots) {
        if (!reduced) {
          const tx = d.tx + Math.sin(time / 1400 + d.phase) * 1.1;
          const ty = d.ty + Math.cos(time / 1700 + d.phase) * 1.1;
          d.vx += (tx - d.x) * 0.008;
          d.vy += (ty - d.y) * 0.008;
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 80 && dist > 0) {
            const force = (80 - dist) / 80;
            d.vx += (dx / dist) * force * 1.6;
            d.vy += (dy / dist) * force * 1.6;
          }
          d.vx *= 0.9;
          d.vy *= 0.9;
          d.x += d.vx;
          d.y += d.vy;
        }
        ctx.fillStyle = d.color;
        ctx.fillRect(d.x, d.y, d.size, d.size);
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      frame = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const leave = () => { pointer.x = pointer.y = -9999; };

    const resize = new ResizeObserver(() => {
      if (loaded && Math.round(canvas.clientWidth) !== size) {
        build();
        if (reduced) draw(0);
      }
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });

    image.onload = () => {
      loaded = true;
      build();
      if (reduced) draw(0);
      else frame = requestAnimationFrame(loop);
      resize.observe(canvas);
      seen.observe(canvas);
    };
    image.src = src;

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      image.onload = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [src]);

  return <canvas ref={ref} role="img" aria-label="Howling wolf logo drawn in gold particles" className={`aspect-square w-full ${className}`} />;
}
