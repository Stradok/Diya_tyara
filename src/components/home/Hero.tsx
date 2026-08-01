"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlowChevrons } from "@/components/decor/GlowChevrons";
import { Car } from "lucide-react";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 flex items-start justify-center">
        <GlowChevrons className="w-[140%] max-w-none opacity-70 mt-[-4%]" />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, transparent, var(--background) 85%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-28 sm:pt-28 sm:pb-36 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent text-sm font-semibold tracking-wide mb-4"
        >
          {t("eyebrow")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black tracking-tight text-balance max-w-3xl"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-muted text-base sm:text-lg max-w-xl text-balance"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9"
        >
          <Link
            href="/category/hilux"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground font-bold px-7 py-3.5 text-sm tracking-wide hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_30px_-8px_var(--accent)]"
          >
            {t("cta")}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="mt-16 flex items-center justify-center"
        >
          <div className="relative flex items-center justify-center size-40 sm:size-52 rounded-full border border-border bg-surface/60">
            <div className="absolute inset-0 rounded-full animate-pulse-glow shadow-[0_0_60px_10px_color-mix(in_srgb,var(--accent)_35%,transparent)]" />
            <Car className="size-16 sm:size-20 text-foreground/90" strokeWidth={1.25} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
