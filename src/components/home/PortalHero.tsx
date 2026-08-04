"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

/** True for narrow / touch-primary viewports — used to tone down the zoom
 *  and scroll-jack distance so the effect doesn't overshoot on phones. */
function useCompactViewport() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px), (pointer: coarse)");
    setCompact(query.matches);
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return compact;
}

function PlaceholderPlate() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/hero-land-cruiser.png"
        alt="Toyota Land Cruiser in the desert"
        fill
        preload
        sizes="100vw"
        className="absolute inset-0 size-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 30% 20%, color-mix(in srgb, #0a0c0e 55%, transparent) 0%, color-mix(in srgb, #0a0c0e 75%, transparent) 55%), radial-gradient(90% 70% at 80% 85%, color-mix(in srgb, #16211f 45%, transparent) 0%, transparent 60%)",
        }}
      />
      <svg className="absolute inset-0 size-full opacity-[0.16]" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#EDE7DC" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%)",
          maskImage: "radial-gradient(circle at 62% 45%, black, transparent 60%)",
        }}
      />
    </div>
  );
}

export function PortalHero() {
  const t = useTranslations("portal");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const reduce = useReducedMotion();
  const compact = useCompactViewport();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const panelStart = useTransform(scrollYProgress, [0, 0.5], ["0%", isRtl ? "115%" : "-115%"]);
  const panelEnd = useTransform(scrollYProgress, [0, 0.5], ["0%", isRtl ? "-115%" : "115%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.6], [1.18, 1]);
  const duotoneOpacity = useTransform(scrollYProgress, [0, 0.55], [0, 0.4]);
  // vmin-based travel so the dots move a consistent, proportional distance
  // on every screen size and aspect ratio instead of a fixed pixel offset.
  const dotA = useTransform(scrollYProgress, [0, 0.6], ["0vmin", "-16vmin"]);
  const dotB = useTransform(scrollYProgress, [0, 0.6], ["0vmin", "16vmin"]);
  const dotOpacity = useTransform(scrollYProgress, [0, 0.15, 0.6], [1, 1, 0]);

  const titleScale = useTransform(scrollYProgress, [0, 0.6], [1, compact ? 1.15 : 1.4]);
  const titleTracking = useTransform(scrollYProgress, [0, 0.6], [0, -0.03]);
  const titleTrackingEm = useMotionTemplate`${titleTracking}em`;
  const spanStart = useTransform(scrollYProgress, [0, 0.6], ["0vw", isRtl ? "6vw" : "-6vw"]);
  const spanEnd = useTransform(scrollYProgress, [0, 0.6], ["0vw", isRtl ? "-6vw" : "6vw"]);

  if (reduce) {
    return (
      <section
        className="relative isolation-isolate overflow-hidden -mt-[58px] pt-[58px] h-[92dvh] min-h-[560px]"
        style={{ overscrollBehaviorY: "contain" }}
      >
        <PlaceholderPlate />
        <div
          className="absolute inset-0"
          style={{ background: "color-mix(in srgb, var(--teal) 16%, transparent)" }}
        />
        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <span className="label-caps text-[10.5px] text-muted mb-5">{t("eyebrow")}</span>
          <h1 className="font-display font-extrabold tracking-[-0.03em] text-[13vw] sm:text-[9vw] leading-none">
            {t("wordmarkStart")} {t("wordmarkEnd")}
          </h1>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative -mt-[58px] h-[250dvh]"
      style={{ overscrollBehaviorY: "contain", touchAction: "pan-y" }}
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden [isolation:isolate]">
        <motion.div className="absolute inset-0" style={{ scale: imageScale, willChange: "transform" }}>
          <PlaceholderPlate />
        </motion.div>

        <motion.div
          className="absolute inset-0"
          style={{
            opacity: duotoneOpacity,
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--accent) 55%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--teal) 55%, transparent) 100%)",
          }}
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 40%, var(--background) 100%)" }}
        />

        {/* Panels — closed at scroll 0, travel past their own width to clear the frame */}
        <motion.div
          className="absolute inset-y-0 start-0 w-[52%] bg-background"
          style={{ x: panelStart }}
        />
        <motion.div
          className="absolute inset-y-0 end-0 w-[52%] bg-background"
          style={{ x: panelEnd }}
        />

        {/* Accent dots travelling to opposite corners — type/dot only, never a filled area elsewhere */}
        <motion.span
          className="absolute top-1/2 start-1/2 size-1.5 rounded-full bg-accent"
          style={{ opacity: dotOpacity, x: dotA, y: dotA }}
        />
        <motion.span
          className="absolute top-1/2 start-1/2 size-1.5 rounded-full bg-teal"
          style={{ opacity: dotOpacity, x: dotB, y: dotB }}
        />

        {/* Wordmark */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <motion.h1
            className="font-display font-extrabold leading-none whitespace-nowrap text-[15vw] sm:text-[9vw]"
            style={{ scale: titleScale, letterSpacing: titleTrackingEm }}
          >
            <motion.span className="inline-block" style={{ x: spanStart }}>
              {t("wordmarkStart")}
            </motion.span>
            <motion.span className="inline-block" style={{ x: spanEnd }}>
              {t("wordmarkEnd")}
              <span className="text-accent">.</span>
            </motion.span>
          </motion.h1>
        </div>

        {/* Corner metadata — pinned throughout, not scroll-driven */}
        <div className="absolute inset-6 sm:inset-8 flex flex-col justify-between pointer-events-none">
          <div className="flex justify-between label-caps text-[10.5px] text-muted-2">
            <span>{t("cornerTop")}</span>
            <span>{t("eyebrow")}</span>
          </div>
          <div className="flex justify-between items-end label-caps text-[10.5px] text-muted-2">
            <span>{t("cornerBottom")}</span>
            <span className="flex items-center gap-2">
              {t("scroll")}
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-4 w-px bg-muted-2"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
