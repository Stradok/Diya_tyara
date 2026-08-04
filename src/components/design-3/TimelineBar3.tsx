/** left%/width% place an absolutely-positioned bar within a track — used to
 * visualize an order's elapsed-vs-total delivery window. */
export function TimelineBar3({ leftPct, widthPct, active = false }: { leftPct: number; widthPct: number; active?: boolean }) {
  return (
    <div className="relative w-full h-1.5 bg-transparent">
      <div
        className="absolute h-full rounded-sm"
        style={{
          left: `${leftPct}%`,
          width: `${widthPct}%`,
          backgroundColor: active ? "#52a8ff" : "rgba(255,255,255,0.18)",
        }}
      />
    </div>
  );
}
