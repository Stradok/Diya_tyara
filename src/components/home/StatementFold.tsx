"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { Wrench } from "lucide-react";

export function StatementFold() {
  const t = useTranslations("statement");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden border-t border-border">
      <div className="mx-auto max-w-5xl w-full px-6 sm:px-10 py-24">
        <span className="label-caps text-[10.5px] text-muted-2">{t("label")}</span>

        <p className="mt-6 font-display font-bold tracking-[-0.02em] leading-[1.15] max-w-[22ch] text-[clamp(24px,3.6vw,52px)]">
          {t("line1")} <span className="text-accent">{t("amber")}</span> {t("line2")}
        </p>

        <span
          aria-hidden
          className="text-stroke font-display font-extrabold block mt-10 text-[18vw] sm:text-[10vw] leading-none select-none"
        >
          {t("index")}
        </span>
      </div>

      {!reduce ? (
        <motion.div
          style={{ rotate, y }}
          className="hidden md:block absolute end-0 top-1/2 -translate-y-1/2 translate-x-[35%] size-[38vw] max-w-[520px] max-h-[520px] rounded-full border border-border opacity-30 overflow-hidden"
        >
          <div className="size-full flex items-center justify-center bg-surface">
            <Wrench className="size-1/3 text-foreground/20" strokeWidth={1} />
          </div>
        </motion.div>
      ) : (
        <div className="hidden md:block absolute end-0 top-1/2 -translate-y-1/2 translate-x-[35%] size-[38vw] max-w-[520px] max-h-[520px] rounded-full border border-border opacity-30 overflow-hidden">
          <div className="size-full flex items-center justify-center bg-surface">
            <Wrench className="size-1/3 text-foreground/20" strokeWidth={1} />
          </div>
        </div>
      )}
    </section>
  );
}
