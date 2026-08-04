"use client";

export function RockerToggle4({ on, onToggle, label }: { on: boolean; onToggle: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={on}
      className="relative w-[46px] h-[26px] rounded-full shrink-0 d4-debossed"
    >
      {on && (
        <span
          className="absolute top-1/2 -translate-y-1/2 start-1.5 size-[5px] rounded-full"
          style={{ backgroundColor: "var(--d4-amber)", boxShadow: "0 0 5px var(--d4-amber-glow)" }}
        />
      )}
      <span
        className="absolute top-[3px] size-5 rounded-full d4-raised transition-[inset-inline-start] duration-200"
        style={{ insetInlineStart: on ? "23px" : "3px" }}
      />
    </button>
  );
}
