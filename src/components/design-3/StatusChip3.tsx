const COLORS = {
  pass: "#62c073",
  warn: "#999999",
  fail: "#ededed",
} as const;

export function StatusChip3({ status, label }: { status: keyof typeof COLORS; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1f1f] px-2.5 py-1">
      <span className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[status] }} />
      <span className="font-[family-name:var(--font-d3-mono)] text-[12px] uppercase tracking-wide text-[#999999]">{label}</span>
    </span>
  );
}
