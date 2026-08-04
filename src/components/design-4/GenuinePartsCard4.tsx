import { Key } from "lucide-react";

export function GenuinePartsCard4() {
  return (
    <div className="rounded-3xl d4-raised p-4 flex items-center gap-4 sm:col-span-2">
      <div className="size-14 shrink-0 rounded-full d4-debossed flex items-center justify-center">
        <Key className="size-6" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
      </div>
      <div className="flex-1">
        <div className="text-[15px] font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>
          Genuine parts guarantee
        </div>
        <div className="text-xs mt-0.5" style={{ color: "var(--d4-muted)" }}>
          Every listing checked against OEM specification
        </div>
      </div>
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white shrink-0"
        style={{ backgroundColor: "var(--d4-ink)" }}
      >
        Genuine
      </span>
    </div>
  );
}
