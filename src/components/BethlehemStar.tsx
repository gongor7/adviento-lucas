/** Estrella de Belén con destello y rayos giratorios. */
export default function BethlehemStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`star-glow ${className}`} aria-hidden="true">
      <g className="rays" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <line x1="60" y1="6" x2="60" y2="24" opacity="0.9" />
        <line x1="60" y1="96" x2="60" y2="114" opacity="0.45" />
        <line x1="6" y1="60" x2="24" y2="60" opacity="0.45" />
        <line x1="96" y1="60" x2="114" y2="60" opacity="0.9" />
        <line x1="22" y1="22" x2="33" y2="33" opacity="0.6" />
        <line x1="87" y1="33" x2="98" y2="22" opacity="0.8" />
        <line x1="22" y1="98" x2="33" y2="87" opacity="0.5" />
        <line x1="87" y1="87" x2="98" y2="98" opacity="0.6" />
      </g>
      <path
        className="star-core"
        d="M60 16 L66.5 53.5 L104 60 L66.5 66.5 L60 104 L53.5 66.5 L16 60 L53.5 53.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}
