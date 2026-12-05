"use client";

import { useEffect, useState } from "react";
import { chapterMeta } from "@/data/chapters";
import { generateStoryDataUrl, shareStoryImage } from "@/lib/story";
import { useAdventStore } from "@/lib/store";
import { Icon } from "@/components/icons";

type RewardOverlayProps = {
  day: number;
  onClose: () => void;
};

/** El premio del día: la promesa del capítulo + historia para Instagram. */
export default function RewardOverlay({ day, onClose }: RewardOverlayProps) {
  const meta = chapterMeta(day);
  const { store, mounted } = useAdventStore();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [shareState, setShareState] = useState<"idle" | "shared" | "cancelled" | "downloaded">("idle");
  const readCount = mounted ? store.read.length : 0;
  const next = day < 24 ? chapterMeta(day + 1) : undefined;

  useEffect(() => {
    if (!meta) return;
    let revoked: string | null = null;
    generateStoryDataUrl({
      day,
      title: meta.title,
      verseText: meta.promise.text,
      verseRef: meta.promise.ref,
      readCount,
    }).then((url) => {
      revoked = url;
      setPreviewUrl(url);
    });
    return () => {
      if (revoked) URL.revokeObjectURL(revoked);
    };
    // readCount se fija al abrir el premio; no se regenera al vuelo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!meta) return null;

  const share = async () => {
    const result = await shareStoryImage({
      day,
      title: meta.title,
      verseText: meta.promise.text,
      verseRef: meta.promise.ref,
      readCount,
    });
    setShareState(result);
  };

  return (
    <div
      className="surprise-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="surprise-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Premio del día ${day}`}
      >
        <p className="reading-kicker rise">Día {day} completado</p>

        <h2 className="surprise-title rise" style={{ animationDelay: "0.12s", fontSize: "clamp(2.2rem, 6vw, 3.6rem)" }}>
          Tu promesa de hoy
        </h2>

        <blockquote className="promise-card rise" style={{ animationDelay: "0.25s" }}>
          <p className="promise-text">“{meta.promise.text}”</p>
          <footer className="promise-ref">{meta.promise.ref} · Reina-Valera 1909</footer>
        </blockquote>

        <p className="rise text-sm text-mist-300" style={{ animationDelay: "0.38s" }}>
          Camino de adviento:{" "}
          <span className="font-display font-semibold text-gold-300">
            {readCount} de 24
          </span>{" "}
          capítulos
          {next && (
            <>
              {" "}· Mañana te espera{" "}
              <span className="text-cream-100">
                Lucas {next.day}: {next.title}
              </span>
            </>
          )}
        </p>

        <div
          className="rise mt-2 flex flex-col items-center gap-4"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="story-frame">
            {previewUrl ? (
              <img src={previewUrl} alt="Historia de Instagram generada" className="story-preview" />
            ) : (
              <div className="story-preview story-placeholder">Generando tu historia…</div>
            )}
          </div>

          <button type="button" className="btn-gold" onClick={share} disabled={!previewUrl}>
            <Icon name="star" className="h-4 w-4" />
            {shareState === "downloaded"
              ? "¡Imagen descargada! Súbela a tu historia"
              : shareState === "shared"
                ? "¡Compartida! ✨"
                : "Compartir en mi historia"}
          </button>
          <p className="max-w-xs text-xs leading-relaxed text-mist-400">
            En el móvil se abre el menú para publicarla directo en Instagram;
            en computadora se descarga para que la subas a tu historia.
          </p>
        </div>

        <button
          type="button"
          className="btn-ghost rise"
          style={{ animationDelay: "0.62s" }}
          onClick={onClose}
        >
          Guardar la promesa en mi corazón
        </button>
      </div>
    </div>
  );
}
