/**
 * Client-side order/tracking reference. There is no backend in this demo,
 * so this ID isn't looked up anywhere — it exists so the customer and the
 * shop have a shared reference number to talk about a specific WhatsApp
 * order, generated fresh each time checkout is opened.
 */
export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RY-${y}${m}${d}-${rand}`;
}
