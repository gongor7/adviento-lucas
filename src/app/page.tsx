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

        <section className="mx-auto w-full max-w-5xl px-4 py-16" aria-labelledby="how-heading">
          <h2 id="how-heading" className="sr-only">
            Cómo funciona
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card-soft flex flex-col items-center gap-3 px-6 py-8 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/30 bg-gold-500/10 text-gold-300">
                <Icon name="star" className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold text-cream-100">
                Una puerta cada día
              </h3>
              <p className="text-sm leading-relaxed text-mist-300">
                Del 1 al 24 de diciembre se abre un capítulo nuevo de Lucas, en orden, del
                pesebre a la tumba vacía.
              </p>
            </div>
            <div className="card-soft flex flex-col items-center gap-3 px-6 py-8 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/30 bg-gold-500/10 text-gold-300">
                <Icon name="scroll" className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold text-cream-100">Lee a tu ritmo</h3>
              <p className="text-sm leading-relaxed text-mist-300">
                Tu progreso se guarda en este navegador. Vuelve cada día y retoma justo donde
                lo dejaste.
              </p>
            </div>
            <div className="card-soft flex flex-col items-center gap-3 px-6 py-8 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/30 bg-gold-500/10 text-gold-300">
                <Icon name="gift" className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold text-cream-100">
                Un premio cada día
              </h3>
              <p className="text-sm leading-relaxed text-mist-300">
                Al terminar cada capítulo te espera su promesa, lista para compartir
                en tu historia. Y el día de Nochebuena, una sorpresa muy especial.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
