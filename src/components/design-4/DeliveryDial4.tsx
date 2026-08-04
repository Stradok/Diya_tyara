"use client";

import { useState } from "react";
import { Truck, Package, Zap } from "lucide-react";

const MODES = [
  { key: "standard", icon: Truck, label: "Standard" },
  { key: "express", icon: Zap, label: "Express" },
  { key: "pickup", icon: Package, label: "Pickup" },
] as const;

export function DeliveryDial4() {
  const [mode, setMode] = useState<(typeof MODES)[number]["key"]>("express");

  return (
    <div className="rounded-3xl d4-raised p-6">
      <div className="flex items-center gap-3 mb-6">
        {MODES.map((m) => {
          const active = m.key === mode;
          const Icon = m.icon;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => setMode(m.key)}
              aria-pressed={active}
              aria-label={m.label}
              className={`flex items-center justify-center size-8 rounded-full ${active ? "d4-pressed" : "d4-raised"}`}
            >
              <Icon className="size-4" strokeWidth={2} style={{ color: active ? "var(--d4-amber-deep)" : "var(--d4-muted)" }} />
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <div className="relative size-60 rounded-full d4-metal">
          <div className="absolute inset-1 rounded-full d4-knurl" />
          <div className="absolute inset-4 rounded-full d4-debossed flex items-center justify-center">
            <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(58,54,45,0.1)" strokeWidth="4" />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="var(--d4-amber)"
                strokeWidth="4"
                strokeDasharray="276"
                strokeDashoffset={mode === "express" ? "90" : mode === "standard" ? "180" : "230"}
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 4px var(--d4-amber-glow))", transition: "stroke-dashoffset 300ms ease" }}
              />
              <circle cx="50" cy="8" r="1.6" fill="var(--d4-amber)" style={{ filter: "drop-shadow(0 0 3px var(--d4-amber-glow))" }} />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-bold leading-none tabular-nums" style={{ fontFamily: "var(--font-d4-display)" }}>
                {mode === "express" ? "6" : mode === "standard" ? "24" : "1"}
                <span className="text-2xl align-top">{mode === "pickup" ? "d" : "h"}</span>
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider mt-2" style={{ color: "var(--d4-muted)" }}>
                {mode === "express" ? "Express to Riyadh" : mode === "standard" ? "Standard delivery" : "Ready for pickup"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
