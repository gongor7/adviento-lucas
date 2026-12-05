"use client";

import { useAdventStore } from "@/lib/store";
import { TOTAL_DAYS } from "@/lib/advent";

export default function ProgressBar() {
  const { store, mounted } = useAdventStore();
  const read = mounted ? store.read.length : 0;
  const pct = (read / TOTAL_DAYS) * 100;

  return (
    <div className="w-full max-w-sm" aria-live="polite">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-mist-400">
          Camino de adviento
        </span>
        <span className="font-display text-sm font-semibold text-gold-300">
          {read} / {TOTAL_DAYS}
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={read}
        aria-valuemin={0}
        aria-valuemax={TOTAL_DAYS}
        aria-label={`Capítulos leídos: ${read} de ${TOTAL_DAYS}`}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      {read === TOTAL_DAYS && mounted && (
        <p className="mt-2 text-center text-xs italic text-gold-200">
          ¡Recorriste todo el Evangelio de Lucas! 🌟
        </p>
      )}
    </div>
  );
}
