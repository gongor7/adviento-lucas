export const TOTAL_DAYS = 24;

/**
 * Número de puertas abiertas según la fecha local del visitante:
 * en diciembre se abre una puerta por día; el resto del año quedan
 * todas abiertas como lectura libre.
 */
export function unlockedDays(now: Date = new Date()): number {
  if (now.getMonth() !== 11) return TOTAL_DAYS;
  return Math.min(now.getDate(), TOTAL_DAYS);
}

export function isDecember(now: Date = new Date()): boolean {
  return now.getMonth() === 11;
}

/** Etiqueta de la fecha del día N, p. ej. "7 de diciembre". */
export function dayDateLabel(day: number): string {
  return new Intl.DateTimeFormat("es", { day: "numeric", month: "long" }).format(
    new Date(2026, 11, day)
  );
}

/** Días que faltan (redondeando hacia arriba) para que se abra el día dado. */
export function daysUntil(day: number, now: Date = new Date()): number {
  const target = new Date(now.getFullYear(), 11, day);
  if (target.getTime() < now.getTime()) target.setFullYear(now.getFullYear() + 1);
  const ms = target.getTime() - now.getTime();
  return Math.max(1, Math.ceil(ms / 86_400_000));
}
