import AdventCalendar from "@/components/AdventCalendar";
import BethlehemStar from "@/components/BethlehemStar";
import ProgressBar from "@/components/ProgressBar";
import SiteFooter from "@/components/SiteFooter";
import { Icon } from "@/components/icons";

export default function HomePage() {
  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <header className="mx-auto w-full max-w-3xl px-5 pt-14 pb-10 text-center sm:pt-20">
        <BethlehemStar className="mx-auto mb-6 w-16 text-gold-300 rise" />
        <p className="hero-kicker rise" style={{ animationDelay: "0.1s" }}>
          1 — 24 de diciembre
        </p>
        <h1 className="hero-title mt-3 text-glow-gold rise" style={{ animationDelay: "0.18s" }}>
          Adviento con Lucas
        </h1>
        <p className="hero-sub mx-auto mt-4 max-w-xl rise" style={{ animationDelay: "0.28s" }}>
          Un capítulo del Evangelio según San Lucas cada día,
          <br />
          hasta Navidad.
        </p>
        <div className="divider mx-auto mt-8 max-w-xs rise" style={{ animationDelay: "0.36s" }}>
          <span>✦</span>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto w-full max-w-5xl px-4 pb-6" aria-labelledby="calendar-heading">
          <div className="mb-6 flex flex-col items-center gap-3 sm:mb-8">
            <h2 id="calendar-heading" className="font-display text-2xl font-semibold text-cream-100">
              Tu calendario
            </h2>
            <ProgressBar />
          </div>
          <AdventCalendar />
        </section>

        <section className="mx-auto w-full max-w-3xl px-4 pt-10 pb-16" aria-labelledby="surprise-heading">
          <div className="surprise-banner">
            <span className="surprise-badge">
              <Icon name="gift" className="h-6 w-6" />
            </span>
            <h2 id="surprise-heading" className="font-display text-2xl font-semibold text-cream-100 text-glow-gold sm:text-3xl">
              Una sorpresa te espera
            </h2>
            <p className="text-sm leading-relaxed text-mist-200">
              Cada día guarda una pequeña sorpresa para cuando termines tu lectura.
            </p>
            <p className="font-display text-lg italic text-gold-200">
              Y el día de Nochebuena… la más especial de todas 🎁
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
