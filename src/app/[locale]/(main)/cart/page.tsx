"use client";

import { useMemo } from "react";
import { Minus, Plus, Trash2, MessageCircle, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { formatSar } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/order";

export default function CartPage() {
  const locale = useLocale();
  const t = useTranslations("cart");
  const tw = useTranslations("whatsapp");
  const { items, setQty, removeItem, subtotal } = useCart();
  // Generated once per cart session (not per render) so the ID shown on
  // screen matches the one sent to WhatsApp.
  const orderId = useMemo(() => generateOrderId(), []);

  if (items.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center py-28 px-4 text-center">
        <h1 className="font-display font-bold text-xl mb-2">{t("title")}</h1>
        <p className="text-muted mb-6">{t("empty")}</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-accent text-accent-foreground font-bold px-6 py-3 text-sm hover:brightness-110 transition-all"
        >
          {t("continueShopping")}
        </Link>
      </main>
    );
  }

  const checkoutHref = buildWhatsAppLink(
    buildOrderMessage(items, subtotal, locale, tw("greeting"), orderId)
  );

  return (
    <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-12">
      <h1 className="font-display font-bold text-2xl tracking-[-0.02em] mb-8">{t("title")}</h1>

      <div className="flex flex-col divide-y divide-border border-y border-border">
        {items.map((item) => {
          const name = locale === "ar" ? item.nameAr : item.nameEn;
          return (
            <div key={item.slug} className="flex items-center gap-4 py-5">
              <div className="size-16 shrink-0 rounded-lg bg-surface border border-border flex items-center justify-center">
                <Wrench className="size-6 text-foreground/25" strokeWidth={1.25} />
              </div>

              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.slug}`} className="font-display font-medium text-sm hover:text-accent transition-colors line-clamp-1">
                  {name}
                </Link>
                <div className="text-xs text-muted-2 font-mono mt-0.5">{item.partNumber}</div>
                <div className="font-display font-semibold text-sm mt-1">{formatSar(item.priceSar, locale)}</div>
              </div>

              <div className="flex items-center border border-border rounded-full overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => setQty(item.slug, item.qty - 1)}
                  className="flex items-center justify-center size-9 hover:bg-surface-2 transition-colors"
                  aria-label="decrease"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(item.slug, item.qty + 1)}
                  className="flex items-center justify-center size-9 hover:bg-surface-2 transition-colors"
                  aria-label="increase"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => removeItem(item.slug)}
                aria-label={t("remove")}
                className="flex items-center justify-center size-9 rounded-full text-muted hover:text-red-400 hover:bg-surface transition-colors shrink-0"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4">
        <div className="flex items-center gap-3 text-lg">
          <span className="text-muted text-sm">{t("subtotal")}</span>
          <span className="font-display font-bold">{formatSar(subtotal, locale)}</span>
        </div>

        <div className="flex items-center gap-2 label-caps text-[11px] text-muted-2">
          <span>{t("orderRef")}</span>
          <span className="font-mono text-foreground tracking-normal normal-case">{orderId}</span>
        </div>

        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-black font-bold px-7 py-3.5 text-sm hover:brightness-105 active:scale-[0.98] transition-all"
        >
          <MessageCircle className="size-5" />
          {t("checkoutWhatsapp")}
        </a>
        <p className="text-xs text-muted max-w-sm text-end">{t("checkoutNote")}</p>
      </div>
    </main>
  );
}
