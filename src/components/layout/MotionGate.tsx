"use client";

import { useEffect } from "react";

/**
 * Adds `.motion-ready` to <html> only once we've confirmed the visitor
 * hasn't asked for reduced motion. Reveal styles in globals.css are scoped
 * under that class, so without JS or with reduced-motion on, everything is
 * simply visible — the finished page, not a broken animation.
 */
export function MotionGate() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion-ready");
  }, []);
  return null;
}
