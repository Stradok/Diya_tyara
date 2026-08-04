"use client";

import { useEffect, useRef } from "react";

/**
 * 32px difference-blend circle that lags the real pointer via lerp.
 * Desktop/mouse only — touch devices never fire a real mousemove, so the
 * dot would otherwise sit frozen at 0,0; we simply don't mount it there.
 */
export function DifferenceCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function onMove(e: MouseEvent) {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    }

    function onOver(e: MouseEvent) {
      const el = (e.target as HTMLElement)?.closest?.("a, button");
      innerRef.current?.classList.toggle("scale-[2.5]", !!el);
    }

    function tick() {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      if (dotRef.current) {
        // Position only — no CSS transition here, the lerp above is already
        // the smoothing. Scale (hover) gets its own CSS-transitioned layer
        // below so the two effects don't compound into rubbery motion.
        dotRef.current.style.transform = `translate3d(${pos.current.x - 16}px, ${pos.current.y - 16}px, 0)`;
      }
      raf.current = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div ref={dotRef} className="fixed left-0 top-0 z-[9998] size-8 pointer-events-none" style={{ willChange: "transform" }} aria-hidden>
      <div
        ref={innerRef}
        className="size-full rounded-full border border-black bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ mixBlendMode: "difference" }}
      />
    </div>
  );
}
