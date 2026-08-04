"use client";

import { useEffect, useRef } from "react";

/** Lightweight single-blob cursor for non-hero pages — same lag/feel as
 * the hero's chain, without the dual-image reveal mask. */
export function BlobCursorDot() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function onMove(e: MouseEvent) {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    }

    let raf: number;
    function tick() {
      pos.current.x += (target.current.x - pos.current.x) * 0.16;
      pos.current.y += (target.current.y - pos.current.y) * 0.16;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${pos.current.x - 14}px, ${pos.current.y - 14}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed left-0 top-0 z-[9998] size-7 rounded-full pointer-events-none"
      style={{ background: "#000", opacity: 0.85, filter: "blur(1px)", willChange: "transform" }}
      aria-hidden
    />
  );
}
