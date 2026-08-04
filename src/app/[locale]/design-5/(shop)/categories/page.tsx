import { Car } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { BlobCursorDot } from "@/components/design-5/BlobCursorDot";

export default async function Design5Categories() {
  const [locale, categories, t] = await Promise.all([getLocale(), getCategories(), getTranslations("categories")]);
  const withCounts = await Promise.all(
    categories.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <BlobCursorDot />
      <h1 className="text-4xl sm:text-5xl mb-14" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("title")}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
        {withCounts.map((c) => (
          <Link key={c.slug} href={`/design-5/category/${c.slug}`} className="group flex flex-col">
            <div className="aspect-square bg-black/[0.03] flex items-center justify-center">
              <Car className="size-10 text-black/15 group-hover:scale-105 transition-transform duration-500" strokeWidth={1} />
            </div>
            <div className="pt-3">
              <div className="text-[15px]">{c.name}</div>
              <div className="text-xs text-black/40 mt-0.5">{t("partsCount", { count: c.count })}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
