"use client";

import { motion } from "framer-motion";
import { Car } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const GRADIENTS = [
  "from-[#3a2a12] via-surface to-surface",
  "from-[#122a3a] via-surface to-surface",
  "from-[#2a123a] via-surface to-surface",
  "from-[#123a2a] via-surface to-surface",
];

export function CategoryCard({
  slug,
  name,
  count,
  index,
}: {
  slug: string;
  name: string;
  count: number;
  index: number;
}) {
  const t = useTranslations("categories");
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 5) * 0.06 }}
    >
      <Link
        href={`/category/${slug}`}
        className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-gradient-to-br p-6 h-40 overflow-hidden transition-all hover:border-accent/60 hover:-translate-y-1"
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`} />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ring-1 ring-inset ring-accent/40 rounded-2xl" />
        <Car
          className="relative size-9 text-foreground/80 group-hover:text-accent transition-colors"
          strokeWidth={1.4}
        />
        <div className="relative text-center">
          <div className="font-bold text-sm">{name}</div>
          <div className="text-xs text-muted mt-0.5">{t("partsCount", { count })}</div>
        </div>
      </Link>
    </motion.div>
  );
}
