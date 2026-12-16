"use client";

import { useEffect, useRef } from "react";

/** Slow rising embers for section backgrounds. */
export default function Embers({ count = 60, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, frame = 0, visible = true;
    const make = (anywhere: boolean) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 8,
      r: 0.5 + Math.random() * 1.8,
      speed: 0.12 + Math.random() * 0.35,
      phase: Math.random() * 6.28,
      color: Math.random() > 0.72 ? "194, 98, 27" : "230, 207, 163",
    });
    let dots: ReturnType<typeof make>[] = [];

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 640 ? Math.round(count / 2) : count;
      dots = Array.from({ length: n }, () => make(true));
    });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    resize.observe(canvas);
    seen.observe(canvas);

    const loop = (t: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        d.y -= d.speed;
        d.x += Math.sin(t / 2200 + d.phase) * 0.15;
        if (d.y < -8) dots[i] = make(false);
        const alpha = 0.25 + 0.35 * Math.abs(Math.sin(t / 1600 + d.phase));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.283);
        ctx.fillStyle = `rgba(${d.color}, ${alpha})`;
        ctx.fill();
      });
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
