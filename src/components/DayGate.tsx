"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { dayDateLabel, daysUntil, unlockedDays } from "@/lib/advent";
import { markOpened } from "@/lib/store";

/**
 * Muestra el capítulo si el día ya está disponible (o si se usa el modo
 * lectura libre con `?libre`); si no, muestra la tarjeta de espera.
 */
export default function DayGate({ day, children }: { day: number; children: ReactNode }) {
  const [status, setStatus] = useState<"checking" | "locked" | "open">("checking");
  const [remaining, setRemaining] = useState(1);

  useEffect(() => {
    const free = new URLSearchParams(window.location.search).has("libre");
    const open = free || day <= unlockedDays();
    if (open) {
      setStatus("open");
      markOpened(day);
    } else {
      setRemaining(daysUntil(day));
      setStatus("locked");
    }
  }, [day]);

  if (status === "checking") {
    return (
      <div className="locked-card flex min-h-56 flex-col items-center justify-center gap-4 p-10 text-center" aria-busy="true">
        <svg viewBox="0 0 24 24" className="h-8 w-8 animate-pulse text-gold-400" fill="currentColor" aria-hidden="true">
          <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z" />
        </svg>
        <span className="text-sm italic text-mist-400">Buscando la llave…</span>
      </div>
    );
  }

  if (status === "locked") {
    return (
      <div className="locked-card flex min-h-56 flex-col items-center justify-center gap-3 p-10 text-center">
        <svg viewBox="0 0 24 24" className="h-9 w-9 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
          <rect x="6" y="10.5" width="12" height="9" rx="1.5" />
          <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" />
        </svg>
        <h2 className="font-display text-2xl font-semibold text-cream-100">
          Esta puerta aún está cerrada
        </h2>
        <p className="text-mist-300">
          El día {day} se abre el <span className="text-gold-300">{dayDateLabel(day)}</span>.
        </p>
        <p className="text-sm italic text-mist-400">
          Faltan {remaining} {remaining === 1 ? "día" : "días"} 🌙
        </p>
        <Link href="/" className="btn-ghost mt-3 text-sm">
          ← Volver al calendario
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
