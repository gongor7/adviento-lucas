"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/chapters";
import { Icon } from "@/components/icons";
import Confetti from "@/components/Confetti";
import { shareStoryImage } from "@/lib/story";
import { useAdventStore } from "@/lib/store";

// Lucas 2:10-11, Reina-Valera 1909 (dominio público), texto normalizado.
const QUOTE =
  "Mas el ángel les dijo: No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo: Que os ha nacido hoy, en la ciudad de David, un Salvador, que es Cristo el Señor.";
const QUOTE_REF = "Lucas 2:10-11 · Reina-Valera 1909";

/** Escena del pesebre en silueta, bajo la estrella de Belén. */
function NativityScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={className}
      role="img"
      aria-label="El pesebre de Belén bajo la estrella"
    >
      <defs>
        <linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141d4c" />
          <stop offset="60%" stopColor="#0b1230" />
          <stop offset="100%" stopColor="#070c26" />
        </linearGradient>
        <radialGradient id="mangerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f7e3ae" stopOpacity="1" />
          <stop offset="40%" stopColor="#e6bc61" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#e6bc61" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0d38a" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#f0d38a" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Cielo propio de la escena, más claro que el fondo de la página */}
      <rect x="0" y="0" width="480" height="320" rx="22" fill="url(#sceneSky)" />

      {/* Estrellitas del cielo de la escena */}
      <g fill="#cdd5f0">
        <circle cx="70" cy="46" r="1.4" opacity="0.7" />
        <circle cx="130" cy="92" r="1.1" opacity="0.5" />
        <circle cx="396" cy="60" r="1.4" opacity="0.7" />
        <circle cx="352" cy="108" r="1" opacity="0.45" />
        <circle cx="52" cy="150" r="1" opacity="0.4" />
        <circle cx="432" cy="140" r="1.1" opacity="0.5" />
      </g>

      {/* Haz de luz desde la estrella */}
      <polygon points="240,58 190,258 290,258" fill="url(#beam)" />

      {/* Estrella de Belén */}
      <g className="star-glow">
        <path
          d="M240 30 L245 47 L262 52 L245 57 L240 74 L235 57 L218 52 L235 47 Z"
          fill="#f7e3ae"
        />
        <line x1="240" y1="18" x2="240" y2="26" stroke="#f0d38a" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="224" y1="52" x2="230" y2="52" stroke="#f0d38a" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="250" y1="52" x2="256" y2="52" stroke="#f0d38a" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Colinas */}
      <path
        d="M0 286 C90 248 170 270 250 262 C330 254 420 276 480 258 V320 H0 Z"
        fill="#060a22"
      />

      {/* Establo (silueta) */}
      <path d="M176 272 V184 L240 146 L304 184 V272 Z" fill="#04061e" />
      <path d="M230 146 h20 v12 h-20 z" fill="#04061e" />

      {/* Resplandor del pesebre */}
      <circle cx="240" cy="238" r="50" fill="url(#mangerGlow)" />

      {/* Pesebre con el niño */}
      <path d="M216 256 h48 l-8 14 h-32 z" fill="#0a0d24" stroke="#1b2650" strokeWidth="1" />

      {/* María, sentada a la izquierda */}
      <g fill="#02040f">
        <circle cx="201" cy="212" r="11" />
        <path d="M201 223 c-16 6-27 22-27 49 h54 c0-27-11-43-27-49 z" />
      </g>

      {/* José, de pie a la derecha */}
      <g fill="#02040f">
        <circle cx="280" cy="203" r="10" />
        <path d="M280 213 c-12 4-17 19-17 59 h34 c0-40-5-55-17-59 z" />
      </g>

      {/* Oveja del pastorcillo */}
      <g fill="#0a0f2e" stroke="#26325e" strokeWidth="1">
        <ellipse cx="338" cy="266" rx="12" ry="8" />
        <circle cx="350" cy="259" r="4" />
      </g>

      {/* Suelo */}
      <rect x="0" y="272" width="480" height="48" fill="#05081f" />
    </svg>
  );
}

/** La sorpresa del día 24: mensaje final, cita, recap del camino y confeti. */
export default function Surprise() {
  const [open, setOpen] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "shared" | "cancelled" | "downloaded">("idle");
  const { store, mounted } = useAdventStore();
  const readCount = mounted ? store.read.length : 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const share = async () => {
    const result = await shareStoryImage({
      day: 24,
      title: "¡Feliz Navidad!",
      verseText: QUOTE,
      verseRef: QUOTE_REF,
      readCount,
      finale: true,
    });
    setShareState(result);
  };

  return (
    <div className="text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold-300">
        Has llegado al final del camino
      </p>
      <button type="button" className="btn-gold text-base" onClick={() => setOpen(true)}>
        <Icon name="gift" className="h-5 w-5" />
        Abrir tu regalo
      </button>

      {open && (
        <div
          className="surprise-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="surprise-panel" role="dialog" aria-modal="true" aria-label="Sorpresa de Navidad">
          <div className="rise w-full max-w-md">
            <div className="rounded-3xl border border-gold-300/15 bg-night-950/40 p-1.5">
              <NativityScene className="mx-auto w-full" />
            </div>
          </div>

            <h2 className="surprise-title rise" style={{ animationDelay: "0.35s" }}>
              ¡Feliz Navidad!
            </h2>

            <blockquote className="surprise-quote rise" style={{ animationDelay: "0.55s" }}>
              “{QUOTE}”
              <footer className="mt-3 text-sm not-italic tracking-[0.2em] text-mist-400">
                {QUOTE_REF}
              </footer>
            </blockquote>

            <p className="rise max-w-md text-mist-300" style={{ animationDelay: "0.75s" }}>
              {readCount === 0
                ? "Este adviento caminaste por el Evangelio según San Lucas: del pesebre a la tumba vacía. "
                : `Recorriste ${
                    readCount === 24 ? "los 24" : `${readCount} de 24`
                  } capítulos del Evangelio según San Lucas: del pesebre a la tumba vacía. `}
              <span className="text-cream-100">El Rey ha nacido — y vive.</span>
            </p>

            <div
              className="rise mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "0.9s" }}
              aria-hidden="true"
            >
              {CHAPTERS.map((chapter, index) => (
                <span
                  key={chapter.day}
                  className="step-lit flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/25 bg-gold-500/10 text-gold-300"
                  style={{ animationDelay: `${0.95 + index * 0.05}s` }}
                >
                  <Icon name={chapter.icon} className="h-4 w-4" />
                </span>
              ))}
            </div>

            <div
              className="rise mt-9 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "1.9s" }}
            >
              <button type="button" className="btn-gold" onClick={share}>
                <Icon name="star" className="h-4 w-4" />
                {shareState === "downloaded"
                  ? "¡Imagen descargada! Súbela a tu historia"
                  : shareState === "shared"
                    ? "¡Compartida! ✨"
                    : "Compartir mi historia de Navidad"}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
                Volver a Lucas 24
              </button>
            </div>
            <p className="rise max-w-xs text-xs leading-relaxed text-mist-400" style={{ animationDelay: "2s" }}>
              En el móvil se abre el menú para publicarla directo en Instagram;
              en computadora se descarga para que la subas a tu historia.
            </p>
          </div>
          <Confetti key={String(open)} count={170} duration={4500} />
        </div>
      )}
    </div>
  );
}
