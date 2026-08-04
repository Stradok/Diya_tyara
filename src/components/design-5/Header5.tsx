"use client";

import { ShoppingCart } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";

export function Header5() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { count } = useCart();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-black/10">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/design-5" className="text-xl" style={{ fontFamily: "var(--font-d5-serif)" }}>
          AutoParts
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/design-5/categories" className="hover:opacity-50 transition-opacity">{t("allCategories")}</Link>
          <Link href="/design-5/search" className="hover:opacity-50 transition-opacity">{t("search")}</Link>
          <button type="button" onClick={() => router.replace(pathname, { locale: nextLocale })} className="uppercase tracking-[0.05em] text-xs hover:opacity-50 transition-opacity">
            {nextLocale}
          </button>
          <Link href="/design-5/cart" className="relative hover:opacity-50 transition-opacity">
            <ShoppingCart className="size-[18px]" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -top-2 -end-2 size-4 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
