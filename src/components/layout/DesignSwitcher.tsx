"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronUp, Palette } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * Every alternate full-site theme lives here. Add a new row when a new
 * design ships — the switcher, active-state highlighting, and routing
 * all pick it up automatically.
 */
const DESIGNS = [
  { href: "/", label: "Original", hint: "Portal hero" },
  { href: "/design-2", label: "Design 2", hint: "Bold editorial" },
  { href: "/design-3", label: "Design 3", hint: "Dark tech" },
  { href: "/design-4", label: "Design 4", hint: "Haven skeuomorphic" },
  { href: "/design-5", label: "Design 5", hint: "Portfolio blob" },
] as const;

export function DesignSwitcher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const active =
    DESIGNS.find((d) => d.href !== "/" && pathname.startsWith(d.href)) ?? DESIGNS[0];

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 right-4 z-[9999]"
      style={{ cursor: "auto" }}
    >
      {open && (
        <div className="mb-2 ms-auto w-56 rounded-xl border border-white/10 bg-[#0a0a0a] shadow-2xl overflow-hidden">
          {DESIGNS.map((d) => {
            const isActive = d.href === active.href;
            return (
              <Link
                key={d.href}
                href={d.href}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setOpen(false)}
              >
                <span className="font-medium">{d.label}</span>
                <span className="text-[11px] text-white/40">{d.hint}</span>
              </Link>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0a] text-white pl-3.5 pr-3 py-2.5 text-sm font-medium shadow-2xl hover:bg-[#161616] transition-colors"
        aria-expanded={open}
      >
        <Palette className="size-4" strokeWidth={1.75} />
        {active.label}
        <ChevronUp className={`size-3.5 transition-transform ${open ? "" : "rotate-180"}`} />
      </button>
    </div>
  );
}
