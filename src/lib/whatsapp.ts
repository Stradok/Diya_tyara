import type { CartItem } from "./cart-context";
import { formatSar } from "./format";

// Demo placeholder number — replace with the real business WhatsApp line.
export const WHATSAPP_NUMBER = "966500000000";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(
  items: CartItem[],
  subtotal: number,
  locale: string,
  greeting: string,
  orderId: string
): string {
  const lines = items.map((i) => {
    const name = locale === "ar" ? i.nameAr : i.nameEn;
    return `• ${name} (${i.partNumber}) × ${i.qty} — ${formatSar(i.priceSar * i.qty, locale)}`;
  });
  const total = locale === "ar" ? `الإجمالي: ${formatSar(subtotal, locale)}` : `Total: ${formatSar(subtotal, locale)}`;
  const ref = locale === "ar" ? `رقم الطلب: ${orderId}` : `Order ref: ${orderId}`;
  const zone = locale === "ar" ? "التوصيل: الرياض فقط حالياً" : "Delivery: Riyadh only for now";
  return [ref, greeting, "", ...lines, "", total, zone].join("\n");
}
