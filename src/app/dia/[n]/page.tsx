import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapterMeta } from "@/data/chapters";
import { dayDateLabel } from "@/lib/advent";
import DayGate from "@/components/DayGate";
import ReadingActions from "@/components/ReadingActions";
import ScrollProgress from "@/components/ScrollProgress";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: 24 }, (_, i) => ({ n: String(i + 1) }));
}

type ChapterData = { chapter: number; verses: { v: number; t: string }[] };

async function loadChapter(day: number): Promise<ChapterData> {
  const file = path.join(process.cwd(), "src", "content", "luke", `luke-${day}.json`);
  return JSON.parse(await fs.readFile(file, "utf8")) as ChapterData;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ n: string }>;
}): Promise<Metadata> {
  const { n } = await params;
  const day = Number(n);
  const meta = chapterMeta(day);
  if (!meta) return {};
  return {
    title: `Día ${day} · Lucas ${day}: ${meta.title}`,
    description: `Adviento, día ${day} de 24. Lee Lucas ${day} — ${meta.title} (Reina-Valera 1909).`,
  };
}

export default async function DayPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const day = Number(n);
  const meta = chapterMeta(day);
  if (!Number.isInteger(day) || !meta) notFound();

  const chapter = await loadChapter(day);
  const prev = day > 1 ? chapterMeta(day - 1) : undefined;
  const next = day < 24 ? chapterMeta(day + 1) : undefined;

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <ScrollProgress />

      <header className="mx-auto w-full max-w-3xl px-5 pt-8">
        <Link href="/" className="link-quiet text-sm">
          ← Calendario
        </Link>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-8">
        <div className="reading-col">
          <p className="reading-kicker text-center">
            Día {day} · {dayDateLabel(day)}
          </p>
          <h1 className="reading-title mt-3 text-center text-glow-gold">Lucas {day}</h1>
          <p className="reading-sub mt-2 text-center">{meta.title}</p>
          <p className="mt-2 text-center text-xs uppercase tracking-[0.25em] text-mist-400">
            {chapter.verses.length} versículos
          </p>
          <div className="divider mx-auto mt-7 max-w-[10rem]">
            <span>✦</span>
          </div>

          <div className="mt-12">
            <DayGate day={day}>
              <article lang="es">
                {chapter.verses.map((verse) => (
                  <p key={verse.v} className="verse">
                    <sup className="vnum">{verse.v}</sup>
                    {verse.t}
                  </p>
                ))}
              </article>
              <ReadingActions day={day} />
            </DayGate>
          </div>

          <nav className="mt-14 grid gap-3 sm:grid-cols-2" aria-label="Días anteriores y siguientes">
            {prev ? (
              <Link href={`/dia/${prev.day}`} className="nav-card sm:text-left">
                <span className="text-[0.68rem] uppercase tracking-[0.2em] text-mist-400">
                  ← Día {prev.day}
                </span>
                <span className="font-display text-lg font-semibold text-cream-100">
                  Lucas {prev.day}: {prev.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" className="hidden sm:block" />
            )}
            {next ? (
              <Link href={`/dia/${next.day}`} className="nav-card sm:text-right">
                <span className="text-[0.68rem] uppercase tracking-[0.2em] text-mist-400">
                  Día {next.day} →
                </span>
                <span className="font-display text-lg font-semibold text-cream-100">
                  Lucas {next.day}: {next.title}
                </span>
              </Link>
            ) : (
              <Link href="/" className="nav-card sm:text-right">
                <span className="text-[0.68rem] uppercase tracking-[0.2em] text-mist-400">
                  Volver al inicio →
                </span>
                <span className="font-display text-lg font-semibold text-cream-100">
                  Tu calendario de adviento
                </span>
              </Link>
            )}
          </nav>
        </div>
      </main>
    </div>
  );
}
