"use client";

import { motion } from "framer-motion";
import { Car } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 5) * 0.06 }}
    >
      <Link
        href={`/category/${slug}`}
        className="group flex flex-col items-center justify-center gap-3 rounded-lg border border-border bg-surface p-6 h-40 transition-colors hover:border-accent/50"
      >
        <Car
          className="size-8 text-foreground/50 group-hover:text-accent transition-colors"
          strokeWidth={1.25}
        />
        <div className="text-center">
          <div className="font-display font-medium text-sm">{name}</div>
          <div className="label-caps text-[10px] text-muted-2 mt-1">{t("partsCount", { count })}</div>
        </div>
      </Link>
    </motion.div>
  );
}
