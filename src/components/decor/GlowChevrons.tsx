/** Decorative nested glowing chevron lines — the visual signature of the
 * hero/section backgrounds. Pure SVG + CSS glow, no imagery required. */
export function GlowChevrons({ className = "" }: { className?: string }) {
  const chevrons = [0, 1, 2, 3];
  return (
    <svg
      viewBox="0 0 1000 700"
      className={`glow-line pointer-events-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {chevrons.map((i) => {
        const spread = 90 + i * 90;
        const top = 40 + i * 55;
        return (
          <path
            key={i}
            d={`M ${500 - spread} ${top + spread * 0.55} L 500 ${top} L ${500 + spread} ${top + spread * 0.55}`}
            stroke="var(--glow)"
            strokeWidth={1.25}
            strokeOpacity={0.9 - i * 0.14}
            className="animate-pulse-glow"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        );
      })}
    </svg>
  );
}
