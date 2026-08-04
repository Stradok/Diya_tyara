"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, ShoppingCart } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const NAV = [
  { href: "/design-3", key: "home" as const },
  { href: "/design-3/categories", key: "allCategories" as const },
  { href: "/design-3/search", key: "search" as const },
];

export function Header3() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const tw = useTranslations("whatsapp");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { count } = useCart();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <>
      <header className="absolute top-[38px] inset-x-0 z-50 px-6 sm:px-14 flex items-center justify-between">
        <Link href="/design-3" className="flex items-center gap-2.5 text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4" stroke="white" strokeWidth="1.5" />
            <path d="M7 15L12 8L17 15" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="text-[20px] font-medium tracking-[-0.02em]">AutoParts</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-white text-[16px] hover:text-[#999999] transition-colors">
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/design-3/cart" className="relative text-white">
            <ShoppingCart className="size-5" strokeWidth={1.75} />
            {count > 0 && (
              <span className="absolute -top-2 -end-2 size-4 rounded-full bg-[#52a8ff] text-black text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: nextLocale })}
            className="font-[family-name:var(--font-d3-mono)] text-[12px] uppercase tracking-wide text-[#999999] hover:text-white transition-colors"
          >
            {nextLocale}
          </button>
          <a
            href={buildWhatsAppLink(tw("greeting"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white text-[#121212] rounded-none px-3 py-2 text-sm font-medium hover:bg-[#e7e7e7] transition-colors"
          >
            {tw("cta")}
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </a>
        </div>

        <button type="button" onClick={() => setOpen(true)} className="md:hidden text-white" aria-label={t("menu")}>
          <Menu className="size-6" strokeWidth={1.75} />
        </button>
      </header>

      <div className={`fixed inset-0 z-[60] bg-black transition-opacity duration-300 md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex items-center justify-between px-6 py-6">
          <span className="text-white text-[20px] font-medium tracking-[-0.02em]">AutoParts</span>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("close")} className="text-white">
            <X className="size-6" strokeWidth={1.75} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-6 mt-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white text-3xl font-medium tracking-[-0.02em] py-3 border-b border-white/10"
            >
              {t(item.key)}
            </Link>
          ))}
          <Link href="/design-3/cart" onClick={() => setOpen(false)} className="text-white text-3xl font-medium tracking-[-0.02em] py-3 border-b border-white/10">
            {t("cart")} {count > 0 ? `(${count})` : ""}
          </Link>
        </nav>
      </div>
    </>
  );
}
