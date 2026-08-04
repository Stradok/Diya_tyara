import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { Reveal } from "@/components/layout/Reveal";

export async function CategoryRoster() {
  const [t, tc, locale, categories] = await Promise.all([
    getTranslations("roster"),
    getTranslations("categories"),
    getLocale(),
    getFeaturedCategories(9),
  ]);

  const withCounts = await Promise.all(
    categories.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20">
        <div className="mb-10">
          <span className="label-caps text-[10.5px] text-muted-2">{t("label")}</span>
          <p className="text-muted text-sm mt-2 max-w-sm">{t("subtitle")}</p>
        </div>

        <div>
          {withCounts.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 9) * 40}>
              <Link
                href={`/category/${c.slug}`}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5 border-b border-border"
              >
                <span className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.01em] group-hover:text-accent transition-colors">
                  {c.name}
                </span>
                <span className="label-caps text-[10.5px] text-muted-2 shrink-0 tabular-nums">
                  {tc("partsCount", { count: c.count })}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
