"use client";

import { useEffect } from "react";

/** Fina línea dorada de progreso de lectura en lo alto de la página. */
export default function ScrollProgress() {
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? el.scrollTop / max : 0;
      document.documentElement.style.setProperty("--reading-progress", `${pct * 100}%`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-40 h-[2px] bg-transparent"
      style={{
        background:
          "linear-gradient(90deg, var(--color-gold-500), var(--color-gold-300)) no-repeat 0 0 / var(--reading-progress, 0%) 100%",
      }}
    />
  );
}
