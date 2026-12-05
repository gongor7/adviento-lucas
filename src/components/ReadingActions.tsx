"use client";

import { useEffect, useState } from "react";
import Confetti from "@/components/Confetti";
import RewardOverlay from "@/components/RewardOverlay";
import Surprise from "@/components/Surprise";
import { useAdventStore } from "@/lib/store";

/** Acciones bajo el capítulo: marcar como leído y recibir el premio del día. */
export default function ReadingActions({ day }: { day: number }) {
  const { store, mounted, markRead } = useAdventStore();
  const [burstKey, setBurstKey] = useState(0);
  const [rewardOpen, setRewardOpen] = useState(false);
  const isRead = mounted && store.read.includes(day);
  const isFinale = day === 24;

  useEffect(() => {
    if (burstKey === 0) return;
    const timer = window.setTimeout(() => setBurstKey(0), 2400);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  const completeReading = () => {
    const wasRead = store.read.includes(day);
    markRead(day);
    setBurstKey(Date.now());
    // El premio del día 24 es la gran sorpresa; los demás días reciben
    // la promesa del capítulo.
    if (!wasRead && !isFinale) setRewardOpen(true);
  };

  return (
    <div className="mt-14">
      {isFinale && <Surprise />}

      <div className="mt-6 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            className={isRead ? "btn-ghost" : "btn-gold"}
            disabled={isRead}
            onClick={completeReading}
          >
            {isRead ? "✓ Capítulo leído" : "Terminé la lectura ✨"}
          </button>
          {isRead && !isFinale && (
            <button type="button" className="btn-ghost" onClick={() => setRewardOpen(true)}>
              Ver mi premio ✨
            </button>
          )}
        </div>
        {burstKey !== 0 && <Confetti key={burstKey} count={70} duration={2200} />}
        <p className="mt-3 text-xs text-mist-400">
          {isRead
            ? "Que esta palabra te acompañe hoy ✨"
            : "Al terminar te espera tu premio: la promesa del capítulo."}
        </p>
      </div>

      {rewardOpen && <RewardOverlay day={day} onClose={() => setRewardOpen(false)} />}
    </div>
  );
}
