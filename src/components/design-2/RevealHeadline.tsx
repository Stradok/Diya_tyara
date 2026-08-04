"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Splits `text` into characters, each masked by an overflow-hidden span
 * and sliding up from translate-y(100%) on mount — the spec's signature
 * editorial letter-reveal. */
export function RevealHeadline({ text, className = "", delayStart = 0 }: { text: string; className?: string; delayStart?: number }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: EASE, delay: delayStart + i * 0.03 }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
