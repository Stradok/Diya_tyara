import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getCategoryBySlug, getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { ProductCard4 } from "@/components/design-4/ProductCard4";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Design4Category({ params }: { params: Promise<{ slug: string }> }) {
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
    <>
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{name}</h1>
        <p className="text-xs mt-1.5" style={{ color: "var(--d4-muted)" }}>{t("partsCount", { count: products.length })}</p>
      </div>
      {products.length === 0 ? (
        <p className="text-sm py-16 text-center" style={{ color: "var(--d4-muted)" }}>—</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {products.map((p) => (
            <ProductCard4 key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
