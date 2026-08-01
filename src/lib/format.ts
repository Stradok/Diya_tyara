export function formatSar(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-US", {
    style: "currency",
    currency: "SAR",
    currencyDisplay: "symbol",
    maximumFractionDigits: 2,
  }).format(amount);
}
