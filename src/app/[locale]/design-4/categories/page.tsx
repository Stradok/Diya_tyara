import { Car } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";

export default async function Design4Categories() {
  const [locale, categories, t] = await Promise.all([getLocale(), getCategories(), getTranslations("categories")]);
  const withCounts = await Promise.all(
    categories.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  return (
    <>
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>
        {t("title")}
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {withCounts.map((c) => (
          <Link key={c.slug} href={`/design-4/category/${c.slug}`} className="rounded-3xl d4-raised p-4 flex flex-col gap-3">
            <div className="size-11 rounded-2xl d4-debossed flex items-center justify-center">
              <Car className="size-5" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
            </div>
            <div>
              <div className="text-[15px] font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{c.name}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--d4-muted)" }}>{t("partsCount", { count: c.count })}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
