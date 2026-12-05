"use client";

import { useEffect, useRef } from "react";

type ConfettiProps = {
  count?: number;
  duration?: number;
};

const COLORS = ["#f0d38a", "#e6bc61", "#f6efdd", "#f7e3ae", "#d3a13f", "#b0413e", "#3f7a5c"];

type Particle = {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  color: string;
};

/** Lluvia dorada de confeti en canvas, se disuelve sola. */
export default function Confetti({ count = 120, duration = 3600 }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const context = ctx;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.5,
      w: 3 + Math.random() * 4,
      h: 5 + Math.random() * 6,
      vy: 70 + Math.random() * 120,
      vx: -28 + Math.random() * 56,
      rot: Math.random() * Math.PI * 2,
      vr: -3.5 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const start = performance.now();
    let raf = 0;

    function frame(now: number) {
      const elapsed = now - start;
      context.clearRect(0, 0, width, height);
      if (elapsed > duration) return;

      const dt = 0.016; // ~60 fps, estable y suficiente para confeti
      for (const p of particles) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.rot += p.vr * dt;
        const life = 1 - elapsed / duration;
        context.save();
        context.globalAlpha = Math.min(1, life * 2.2);
        context.translate(p.x, p.y);
        context.rotate(p.rot);
        context.fillStyle = p.color;
        context.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        context.restore();
      }
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [count, duration]);

  return <canvas ref={canvasRef} className="confetti-layer" aria-hidden="true" />;
}
