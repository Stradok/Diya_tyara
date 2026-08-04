"use client";

import { useState } from "react";
import { Plus, X, Search, ShoppingCart } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";

export function Header2({ categories }: { categories: { slug: string; name: string; count: number }[] }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const { count } = useCart();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 sm:px-10 py-6">
          <Link href="/design-2" className="text-white text-2xl font-bold tracking-tighter lowercase">
            ap.
          </Link>
          <div className="flex items-center gap-5">
            <Link href="/design-2/cart" className="relative text-white">
              <ShoppingCart className="size-5" strokeWidth={1.75} />
              {count > 0 && (
                <span className="absolute -top-2 -end-2 size-4 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label={t("menu")} className="text-white">
              <Plus className="size-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-white text-black transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 sm:px-10 py-6">
          <span className="text-2xl font-bold tracking-tighter lowercase">ap.</span>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("close")}>
            <X className="size-6" strokeWidth={1.75} />
          </button>
        </div>

        <nav className="px-6 sm:px-10 mt-8 grid md:grid-cols-2 gap-y-3 gap-x-8 max-w-4xl">
          <Link
            href="/design-2"
            onClick={() => setOpen(false)}
            className="text-5xl sm:text-6xl font-bold tracking-[-0.05em] leading-[0.95] hover:opacity-50 transition-opacity md:col-span-2"
          >
            {t("home")}
          </Link>
          <Link
            href="/design-2/search"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 text-5xl sm:text-6xl font-bold tracking-[-0.05em] leading-[0.95] hover:opacity-50 transition-opacity md:col-span-2"
          >
            <Search className="size-9" strokeWidth={1.75} />
            {t("search")}
          </Link>
        </nav>

        <div className="px-6 sm:px-10 mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 max-w-4xl">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/design-2/category/${c.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between gap-3 py-2 border-b border-black/10 hover:opacity-50 transition-opacity"
            >
              <span className="text-sm font-medium">{c.name}</span>
              <span className="font-mono text-[11px] text-[#737373]">{c.count}</span>
            </Link>
          ))}
        </div>

        <div className="absolute bottom-8 px-6 sm:px-10 inset-x-0 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">Riyadh, KSA</span>
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: nextLocale })}
            className="font-mono text-[11px] uppercase tracking-[0.1em] hover:text-[#737373] transition-colors"
          >
            {nextLocale === "ar" ? "العربية" : "English"}
          </button>
        </div>
      </div>
    </>
  );
}
