const BARS = [40, 55, 35, 60, 48, 52, 72];

export function ActivityMeter4() {
  const maxBar = Math.max(...BARS);

  return (
    <div className="rounded-3xl d4-debossed p-5 flex items-center justify-between gap-6">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: "var(--d4-muted)" }}>
          This week
        </span>
        <div className="text-[22px] font-semibold tabular-nums mt-1" style={{ fontFamily: "var(--font-d4-mono)" }}>
          42 orders
        </div>
        <p className="text-xs mt-1" style={{ color: "var(--d4-muted)" }}>12% more than last week</p>
      </div>

      <svg width="120" height="44" viewBox="0 0 120 44">
        {BARS.map((v, i) => {
          const h = (v / maxBar) * 36;
          const isLast = i === BARS.length - 1;
          return (
            <rect
              key={i}
              x={i * 17}
              y={44 - h}
              width="12"
              height={h}
              rx="3"
              fill={isLast ? "var(--d4-amber)" : "rgba(58,54,45,0.22)"}
            />
          );
        })}
      </svg>
    </div>
  );
}
