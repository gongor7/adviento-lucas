import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-5 px-5 text-center">
      <svg
        viewBox="0 0 24 24"
        className="h-12 w-12 text-gold-400"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z" />
      </svg>
      <h1 className="font-display text-3xl font-semibold text-cream-100">
        Esta puerta no existe
      </h1>
      <p className="max-w-sm text-mist-300">
        El adviento tiene 24 días, del 1 al 24 de diciembre.
      </p>
      <Link href="/" className="btn-gold">
        Volver al calendario
      </Link>
    </div>
  );
}
