"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export interface NavCategory {
  slug: string;
  name: string;
  count: number;
}

export function NavOverlay({ categories }: { categories: NavCategory[] }) {
  const t = useTranslations("nav");
  const tc = useTranslations("categories");
  const [open, setOpen] = useState(false);
  // The overlay must portal to <body>: Header uses backdrop-blur (a
  // backdrop-filter), and per spec, filter/backdrop-filter on an ancestor
  // creates a new containing block for position:fixed descendants — without
  // the portal, "fixed inset-0" resolves against the 58px header box
  // instead of the viewport.
  const [mounted, setMounted] = useState(false);

  // Standard SSR-safe portal-target pattern: document.body doesn't exist
  // during server render, so the portal only mounts after hydration.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("menu")}
        className="flex items-center gap-2 label-caps text-[10.5px] text-foreground/80 hover:text-accent transition-colors px-2 py-2"
      >
        <Menu className="size-4" strokeWidth={1.75} />
        <span className="hidden sm:inline">{t("menu")}</span>
      </button>

      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-background"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between h-[58px] px-4 sm:px-6 border-b border-border shrink-0">
                <span className="label-caps text-[10.5px] text-muted-2">{t("menu")}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("close")}
                  className="flex items-center gap-2 label-caps text-[10.5px] text-foreground/80 hover:text-accent transition-colors"
                >
                  <span className="hidden sm:inline">{t("close")}</span>
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                <div className="mx-auto max-w-3xl px-6 py-10 sm:py-16">
                  <nav className="flex flex-col">
                    <Link
                      href="/categories"
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-4 border-b border-border font-display text-3xl sm:text-5xl font-bold tracking-tight hover:text-accent transition-colors"
                    >
                      {tc("title")}
                      <ArrowUpRight className="size-6 sm:size-8 opacity-0 group-hover:opacity-100 transition-opacity text-accent" strokeWidth={1.5} />
                    </Link>
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/category/${c.slug}`}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-3.5 border-b border-border"
                      >
                        <span className="font-display text-lg sm:text-2xl font-semibold tracking-tight group-hover:text-accent transition-colors">
                          {c.name}
                        </span>
                        <span className="label-caps text-[10.5px] text-muted-2 tabular-nums">
                          {tc("partsCount", { count: c.count })}
                        </span>
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                    <Link
                      href="/search"
                      onClick={() => setOpen(false)}
                      className="label-caps text-[10.5px] text-muted hover:text-accent transition-colors"
                    >
                      {t("search")}
                    </Link>
                    <Link
                      href="/cart"
                      onClick={() => setOpen(false)}
                      className="label-caps text-[10.5px] text-muted hover:text-accent transition-colors"
                    >
                      {t("cart")}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
