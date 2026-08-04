"use client";

import { Home, LayoutGrid, Search, ShoppingCart, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function BottomTabBar4() {
  const pathname = usePathname();
  const tw = useTranslations("whatsapp");
  const { count } = useCart();
  const isHome = pathname === "/design-4";

  return (
    <div className="sticky bottom-0 z-40 d4-raised rounded-t-2xl px-6 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]">
      <div className="flex items-end justify-between max-w-md mx-auto">
        <Link href="/design-4" className="flex flex-col items-center gap-1.5">
          <Home className="size-6" strokeWidth={isHome ? 2.25 : 1.75} style={{ color: isHome ? "var(--d4-ink)" : "var(--d4-muted)" }} />
          {isHome && <span className="size-1 rounded-full" style={{ backgroundColor: "var(--d4-amber)", boxShadow: "0 0 4px var(--d4-amber-glow)" }} />}
        </Link>

        <Link href="/design-4/categories" className="flex flex-col items-center gap-1.5">
          <LayoutGrid className="size-6" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
        </Link>

        <Link href="/design-4/search" className="-mt-8 flex items-center justify-center size-14 rounded-full d4-metal" aria-label="Search">
          <Search className="size-6" strokeWidth={2} style={{ color: "var(--d4-ink)" }} />
        </Link>

        <Link href="/design-4/cart" className="relative flex flex-col items-center gap-1.5">
          <ShoppingCart className="size-6" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
          {count > 0 && (
            <span
              className="absolute -top-1.5 start-4 size-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
              style={{ backgroundColor: "var(--d4-amber)" }}
            >
              {count}
            </span>
          )}
        </Link>

        <a href={buildWhatsAppLink(tw("greeting"))} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5">
          <MessageCircle className="size-6" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
        </a>
      </div>
    </div>
  );
}
