import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { getProductBySlug, getProducts, getRelatedProducts, localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductActions3 } from "@/components/design-3/ProductActions3";
import { ProductCard3 } from "@/components/design-3/ProductCard3";
import { StatusChip3 } from "@/components/design-3/StatusChip3";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Design3Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, locale, t] = await Promise.all([getProductBySlug(slug), getLocale(), getTranslations("product")]);
  if (!product) notFound();

  const { name } = localizeProduct(product, locale);
  const related = await getRelatedProducts(product, 4);
  const stockStatus = product.quantity === 0 ? ("fail" as const) : product.quantity < 20 ? ("warn" as const) : ("pass" as const);
  const stockLabel = product.quantity === 0 ? "Out of stock" : product.quantity < 20 ? "Low stock" : "In stock";

  const details = [
    { label: t("fits"), value: product.fits.join(", ") },
    { label: t("years"), value: product.years.join(", ") },
    { label: t("engines"), value: product.engines.join(", ") },
    { label: t("material"), value: product.materials.join(", ") },
    { label: t("quantityAvailable"), value: String(product.quantity) },
  ].filter((d) => d.value);

  return (
    <main className="flex-1 pt-36 px-6 sm:px-14 pb-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">
        <div className="relative aspect-square bg-[#0a0a0a] ring-1 ring-white/[0.145] flex items-center justify-center">
          <Wrench className="size-24 text-white/15" strokeWidth={1} />
          <div className="absolute top-4 start-4">
            <StatusChip3 status={stockStatus} label={stockLabel} />
          </div>
        </div>

        <div className="flex flex-col">
          <span className="font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide text-[#999999]">{product.partNumber}</span>
          <h1 className="font-medium tracking-[-0.02em] text-3xl sm:text-4xl mt-3 text-balance">{name}</h1>

          <div className="flex items-baseline gap-3 mt-6">
            {product.priceSar != null ? (
              <>
                <span className="text-3xl font-semibold">{formatSar(product.priceSar, locale)}</span>
                {product.compareAtPriceSar && (
                  <span className="text-[#999999] line-through">{formatSar(product.compareAtPriceSar, locale)}</span>
                )}
              </>
            ) : (
              <span className="text-[#999999]">{t("priceOnRequest")}</span>
            )}
          </div>

          <div className="mt-8">
            <ProductActions3 product={product} name={name} />
          </div>

          {details.length > 0 && (
            <dl className="mt-10 divide-y divide-white/[0.08] border-t border-white/[0.145]">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="font-[family-name:var(--font-d3-mono)] text-[11px] uppercase tracking-wide text-[#999999]">{d.label}</dt>
                  <dd className="font-medium text-end">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="max-w-6xl mx-auto mt-24">
          <h2 className="font-medium tracking-[-0.02em] text-2xl mb-8">{t("related")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard3 key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
