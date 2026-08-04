import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getCategoryBySlug, getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { ProductCard3 } from "@/components/design-3/ProductCard3";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Design3Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [category, locale, products, t] = await Promise.all([
    getCategoryBySlug(slug),
    getLocale(),
    getProductsByCategory(slug),
    getTranslations("categories"),
  ]);

  if (!category) notFound();
  const { name } = localizeCategory(category, locale);

  return (
    <main className="flex-1 pt-36 px-6 sm:px-14 pb-24">
      <div className="mb-12">
        <h1 className="font-medium tracking-[-0.02em] text-4xl sm:text-5xl">{name}</h1>
        <p className="font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide text-[#999999] mt-3">
          {t("partsCount", { count: products.length })}
        </p>
      </div>
      {products.length === 0 ? (
        <p className="text-[#999999] py-16 text-center">—</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard3 key={p.slug} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
