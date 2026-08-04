import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedCategories, getProducts, getProductsByCategory, localizeCategory } from "@/lib/data";
import { RevealHeadline } from "@/components/design-2/RevealHeadline";
import { Marquee } from "@/components/design-2/Marquee";
import { ProductTile } from "@/components/design-2/ProductTile";

export default async function Design2Home() {
  const locale = await getLocale();
  const [t, tPortal, tStatement, tCatalogue, featured, allProducts] = await Promise.all([
    getTranslations("hero"),
    getTranslations("portal"),
    getTranslations("statement"),
    getTranslations("catalogue"),
    getFeaturedCategories(10),
    getProducts(),
  ]);

  const marqueeItems = await Promise.all(
    featured.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  const gridProducts = allProducts.filter((p) => p.priceSar != null).slice(0, 10);
  const wordmark = `${tPortal("wordmarkStart")}${tPortal("wordmarkEnd")}.`;

  return (
    <main className="flex-1">
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-bold tracking-[-0.05em] leading-[0.9] text-[13vw] sm:text-[12vw]">
          <RevealHeadline text={wordmark} />
        </h1>
        <p className="text-[#525252] text-lg sm:text-2xl mt-8 max-w-lg text-balance">{t("subtitle")}</p>
      </section>

      <section className="py-6">
        <Marquee items={marqueeItems} />
      </section>

      <section className="py-32 sm:py-40 px-6">
        <p className="max-w-3xl mx-auto text-center text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.15]">
          {tStatement("line1")}{" "}
          <span className="underline decoration-1 underline-offset-4">{tStatement("amber")}</span>{" "}
          {tStatement("line2")}
        </p>
      </section>

      <section className="px-6 sm:px-10 pb-32">
        <div className="flex items-end justify-between mb-10 max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">{tCatalogue("headline")}</h2>
          <Link href="/design-2/categories" className="font-mono text-xs uppercase tracking-[0.1em] hover:opacity-50 transition-opacity">
            {tCatalogue("browseAll")} →
          </Link>
        </div>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 gap-x-8 gap-y-14">
          {gridProducts.map((p) => (
            <ProductTile key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      </section>
    </main>
  );
}
