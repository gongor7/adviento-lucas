import type { IconName } from "@/components/icons";

export type ChapterMeta = {
  /** Día de adviento (1-24), coincide con el capítulo de Lucas. */
  day: number;
  /** Título corto del capítulo para tarjetas y cabeceras. */
  title: string;
  /** Icono que representa el día en el calendario. */
  icon: IconName;
};

export const CHAPTERS: ChapterMeta[] = [
  { day: 1, title: "El anuncio del Salvador", icon: "angel" },
  { day: 2, title: "Nace el Salvador", icon: "star" },
  { day: 3, title: "Voz en el desierto", icon: "dove" },
  { day: 4, title: "El ministerio comienza", icon: "scroll" },
  { day: 5, title: "Pescadores de hombres", icon: "boat" },
  { day: 6, title: "Las bienaventuranzas", icon: "heart" },
  { day: 7, title: "Fe y perdón", icon: "lamb" },
  { day: 8, title: "La Palabra y la fe", icon: "wheat" },
  { day: 9, title: "¿Quién es Jesús?", icon: "cross" },
  { day: 10, title: "El buen samaritano", icon: "heart" },
  { day: 11, title: "El Padre nuestro", icon: "lantern" },
  { day: 12, title: "Tesoros en el cielo", icon: "crown" },
  { day: 13, title: "La puerta estrecha", icon: "door" },
  { day: 14, title: "La gran cena", icon: "bread" },
  { day: 15, title: "El hijo que volvió", icon: "heart" },
  { day: 16, title: "El rico y Lázaro", icon: "coin" },
  { day: 17, title: "Fe y gratitud", icon: "candle" },
  { day: 18, title: "El ciego ve", icon: "sunrise" },
  { day: 19, title: "Zaqueo y el Rey", icon: "tree" },
  { day: 20, title: "¿Con qué autoridad?", icon: "scroll" },
  { day: 21, title: "Velad y orad", icon: "candle" },
  { day: 22, title: "La última cena", icon: "chalice" },
  { day: 23, title: "El Calvario", icon: "cross" },
  { day: 24, title: "¡Él vive!", icon: "sunrise" },
];

export function chapterMeta(day: number): ChapterMeta | undefined {
  return CHAPTERS.find((c) => c.day === day);
}
