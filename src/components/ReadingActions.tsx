"use client";

import { useEffect, useState } from "react";
import Confetti from "@/components/Confetti";
import Surprise from "@/components/Surprise";
import { useAdventStore } from "@/lib/store";

/** Acciones bajo el capítulo: marcar como leído (y la sorpresa del día 24). */
export default function ReadingActions({ day }: { day: number }) {
  const { store, mounted, markRead } = useAdventStore();
  const [burstKey, setBurstKey] = useState(0);
  const isRead = mounted && store.read.includes(day);

  useEffect(() => {
    if (burstKey === 0) return;
    const timer = window.setTimeout(() => setBurstKey(0), 2400);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  return (
    <div className="mt-14">
      {day === 24 && <Surprise />}

      <div className="mt-6 text-center">
        <button
          type="button"
          className={isRead ? "btn-ghost" : "btn-gold"}
          disabled={isRead}
          onClick={() => {
            markRead(day);
            setBurstKey(Date.now());
          }}
        >
          {isRead ? "✓ Capítulo leído" : "Marcar como leído"}
        </button>
        {burstKey !== 0 && <Confetti key={burstKey} count={70} duration={2200} />}
        <p className="mt-3 text-xs text-mist-400">
          {isRead
            ? "Que estas palabras te acompañen hoy ✨"
            : "Cuando termines, márcalo para ver tu progreso."}
        </p>
      </div>
    </div>
  );
}
