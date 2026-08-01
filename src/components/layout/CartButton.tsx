"use client";

import { ShoppingCart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { useTranslations } from "next-intl";

export function CartButton() {
  const { count } = useCart();
  const t = useTranslations("nav");

  return (
    <Link
      href="/cart"
      aria-label={t("cart")}
      className="relative flex items-center justify-center size-9 rounded-full hover:bg-surface transition-colors"
    >
      <ShoppingCart className="size-5" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute -top-1 -end-1 min-w-4.5 h-4.5 px-1 rounded-full bg-accent text-accent-foreground text-[11px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}
