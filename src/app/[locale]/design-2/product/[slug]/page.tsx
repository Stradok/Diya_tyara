import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { getProductBySlug, getProducts, getRelatedProducts, localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductActions2 } from "@/components/design-2/ProductActions2";
import { ProductTile } from "@/components/design-2/ProductTile";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Design2Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, locale, t] = await Promise.all([
    getProductBySlug(slug),
    getLocale(),
    getTranslations("product"),
  ]);

  if (!product) notFound();

  const { name } = localizeProduct(product, locale);
  const related = await getRelatedProducts(product, 3);

  const details = [
    { label: t("fits"), value: product.fits.join(", ") },
    { label: t("years"), value: product.years.join(", ") },
    { label: t("engines"), value: product.engines.join(", ") },
    { label: t("material"), value: product.materials.join(", ") },
    { label: t("quantityAvailable"), value: String(product.quantity) },
  ].filter((d) => d.value);

  return (
    <main className="flex-1 pt-32 px-6 sm:px-10 pb-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">
        <div className="aspect-square rounded-md bg-[#f0f0f0] flex items-center justify-center">
          <Wrench className="size-24 text-black/15" strokeWidth={1} />
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#737373]">{product.partNumber}</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.95] mt-3 text-balance">{name}</h1>

          <div className="flex items-baseline gap-3 mt-6">
            {product.priceSar != null ? (
              <>
                <span className="text-3xl font-bold">{formatSar(product.priceSar, locale)}</span>
                {product.compareAtPriceSar && (
                  <span className="text-[#737373] line-through">{formatSar(product.compareAtPriceSar, locale)}</span>
                )}
              </>
            ) : (
              <span className="text-[#525252]">{t("priceOnRequest")}</span>
            )}
          </div>

          <div className="mt-8">
            <ProductActions2 product={product} name={name} />
          </div>

          {details.length > 0 && (
            <dl className="mt-10 divide-y divide-black/10 border-t border-black/10">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">{d.label}</dt>
                  <dd className="font-medium text-end">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="max-w-6xl mx-auto mt-24">
          <h2 className="text-2xl font-bold tracking-[-0.03em] mb-8">{t("related")}</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {related.map((p) => (
              <ProductTile key={p.slug} product={p} locale={locale} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
