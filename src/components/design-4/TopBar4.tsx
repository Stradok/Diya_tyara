"use client";

import { useState } from "react";
import { Cloud, Menu, X, ShoppingCart } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";

export function TopBar4({ categories }: { categories: { slug: string; name: string; count: number }[] }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { count } = useCart();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <>
      <div className="sticky top-0 z-40 d4-raised rounded-b-2xl">
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <Link href="/design-4" className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-d4-display)" }}>
              AutoParts
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 d4-debossed">
              <Cloud className="size-3.5" style={{ color: "var(--d4-muted)" }} strokeWidth={2} />
              <span className="text-[13px] font-semibold" style={{ color: "var(--d4-muted)" }}>
                Riyadh
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/design-4/cart" className="relative flex items-center justify-center size-10 rounded-full d4-raised">
              <ShoppingCart className="size-4.5" strokeWidth={2} />
              {count > 0 && (
                <span
                  className="absolute -top-1 -end-1 size-4.5 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                  style={{ backgroundColor: "var(--d4-amber)" }}
                >
                  {count}
                </span>
              )}
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label={t("menu")} className="flex items-center justify-center size-10 rounded-full d4-raised">
              <Menu className="size-4.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[70] transition-transform duration-500 ${open ? "translate-y-0" : "-translate-y-full"}`}
        style={{ background: "linear-gradient(180deg, var(--d4-wall-1), var(--d4-wall-2))" }}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-4">
          <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-d4-display)" }}>
            AutoParts
          </span>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("close")} className="flex items-center justify-center size-10 rounded-full d4-raised">
            <X className="size-4.5" strokeWidth={2} />
          </button>
        </div>
        <nav className="flex flex-col gap-3 px-5 mt-4">
          <Link href="/design-4" onClick={() => setOpen(false)} className="rounded-2xl d4-raised px-5 py-4 text-lg font-semibold">
            {t("home")}
          </Link>
          <Link href="/design-4/categories" onClick={() => setOpen(false)} className="rounded-2xl d4-raised px-5 py-4 text-lg font-semibold">
            {t("allCategories")}
          </Link>
          <Link href="/design-4/search" onClick={() => setOpen(false)} className="rounded-2xl d4-raised px-5 py-4 text-lg font-semibold">
            {t("search")}
          </Link>
          {categories.slice(0, 6).map((c) => (
            <Link key={c.slug} href={`/design-4/category/${c.slug}`} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl d4-debossed px-5 py-3.5 text-sm font-medium">
              {c.name}
              <span className="text-xs" style={{ color: "var(--d4-muted)" }}>{c.count}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: nextLocale })}
            className="rounded-2xl d4-debossed px-5 py-3.5 text-sm font-medium text-start"
          >
            {nextLocale === "ar" ? "العربية" : "English"}
          </button>
        </nav>
      </div>
    </>
  );
}
