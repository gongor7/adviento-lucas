"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { CHAPTERS } from "@/data/chapters";
import { dayDateLabel, daysUntil, isDecember, unlockedDays } from "@/lib/advent";
import { markOpened, useAdventStore } from "@/lib/store";
import type { CSSProperties } from "react";

/** Semilla fija: el orden de las puertas está mezclado como en un calendario real. */
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DOOR_ORDER = (() => {
  const days = CHAPTERS.map((c) => c.day);
  const rand = mulberry32(24);
  for (let i = days.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [days[i], days[j]] = [days[j], days[i]];
  }
  return days;
})();

/** Tintes alternos para las puertas (azul noche, verde pino, vino). */
const TINTS: Array<[string, string]> = [
  ["#111b3c", "#0a1230"],
  ["#0e2434", "#081621"],
  ["#2a1330", "#150a1e"],
];

export default function AdventCalendar() {
  const router = useRouter();
  const { store, mounted } = useAdventStore();
  const [unlocked, setUnlocked] = useState<number | null>(null);
  const [december, setDecember] = useState(false);
  const [today, setToday] = useState<number | null>(null);
  const [shaking, setShaking] = useState<number | null>(null);
  const [opening, setOpening] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    setUnlocked(unlockedDays(now));
    setDecember(isDecember(now));
    const date = now.getDate();
    setToday(isDecember(now) && date >= 1 && date <= 24 ? date : null);
  }, []);

  const openDoor = (day: number) => {
    markOpened(day);
    setOpening(day);
    window.setTimeout(() => router.push(`/dia/${day}`), 240);
  };

  const nudgeLocked = (day: number) => {
    setShaking(day);
    window.setTimeout(() => setShaking((current) => (current === day ? null : current)), 500);
  };

  const readSet = new Set(mounted ? store.read : []);
  const hintDay = shaking;

  return (
    <div>
      {/* Mensaje de temporada */}
      <p className="mb-6 text-center text-sm italic text-mist-300" aria-live="polite">
        {!mounted || unlocked === null ? (
          <span className="opacity-0">cargando…</span>
        ) : december && unlocked < 24 ? (
          <>
            Se abre una puerta cada día de diciembre.
            {unlocked >= 1 && (
              <>
                {" "}
                Hoy te espera el <span className="text-gold-300">día {unlocked}</span> ✨
              </>
            )}
          </>
        ) : december && unlocked === 24 ? (
          <>¡Es Nochebuena! Todas las puertas están abiertas 🎄</>
        ) : (
          <>Estamos fuera de Adviento: todas las puertas están abiertas como lectura libre 📖</>
        )}
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 sm:gap-3.5" role="list">
        {DOOR_ORDER.map((day, index) => {
          const meta = CHAPTERS.find((c) => c.day === day)!;
          const isOpen = unlocked !== null && day <= unlocked;
          const isRead = readSet.has(day);
          const isToday = today === day;
          const isShaking = shaking === day;
          const isOpening = opening === day;
          const tint = TINTS[index % TINTS.length];
          const classes = [
            "door",
            isOpen ? "door-open" : "door-locked",
            isRead ? "door-read" : "",
            isToday ? "door-today" : "",
            isShaking ? "door-shake" : "",
            isOpening ? "door-opening" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const style = { "--door-a": tint[0], "--door-b": tint[1] } as CSSProperties;

          return (
            <div key={day} role="listitem">
              {isOpen ? (
                <button
                  type="button"
                  className={classes}
                  style={style}
                  onClick={() => openDoor(day)}
                  aria-label={`Abrir el día ${day}: Lucas ${day}, ${meta.title}${isToday ? " (hoy)" : ""}`}
                >
                  <Icon name={meta.icon} className="door-icon" />
                  <span className="door-num">{day}</span>
                  <span className="door-ref">Lucas {day}</span>
                  {isToday && (
                    <span className="door-chip-hoy" aria-hidden="true">
                      HOY
                    </span>
                  )}
                  {isRead && (
                    <span className="door-chip" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  className={classes}
                  style={style}
                  onClick={() => nudgeLocked(day)}
                  aria-label={`Día ${day}: se abre el ${dayDateLabel(day)}`}
                >
                  <Icon name={meta.icon} className="door-icon" />
                  <span className="door-num">{day}</span>
                  <span className="door-ref">Lucas {day}</span>
                  <svg
                    className="door-lock"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="6" y="10.5" width="12" height="9" rx="1.5" />
                    <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" />
                  </svg>
                  {hintDay === day && (
                    <span className="door-hint fade-in">
                      Se abre el {dayDateLabel(day)} ({daysUntil(day)} día
                      {daysUntil(day) === 1 ? "" : "s"})
                    </span>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
