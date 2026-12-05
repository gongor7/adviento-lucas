"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
  freq: number;
  opacity: number;
  gold: boolean;
};

/** Nieve suave en canvas; se omite si el usuario prefiere menos movimiento. */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const surface = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const context = ctx;

    let width = 0;
    let height = 0;
    let raf = 0;
    let flakes: Flake[] = [];
    let time = 0;

    function spawn(count: number): Flake[] {
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.9,
        vy: 14 + Math.random() * 26, // px/s
        drift: 8 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 0.7,
        opacity: 0.25 + Math.random() * 0.55,
        gold: Math.random() < 0.12,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      surface.width = width * dpr;
      surface.height = height * dpr;
      surface.style.width = `${width}px`;
      surface.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((width * height) / 16000));
      flakes = spawn(count);
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dt = Math.min((now - time) / 1000, 0.05);
      time = now;
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.vy * dt;
        flake.x += Math.sin(now / 1000 * flake.freq + flake.phase) * flake.drift * dt;
        if (flake.y > height + 4) {
          flake.y = -4;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 4) flake.x = -4;
        if (flake.x < -4) flake.x = width + 4;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fillStyle = flake.gold
          ? `rgba(240, 211, 138, ${flake.opacity})`
          : `rgba(246, 239, 221, ${flake.opacity})`;
        context.fill();
      }
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-layer" aria-hidden="true" />;
}
