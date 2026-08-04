import { getLocale } from "next-intl/server";
import { getFeaturedCategories, getProducts, getProductsByCategory, localizeCategory } from "@/lib/data";
import { CategoryChips4 } from "@/components/design-4/CategoryChips4";
import { DeliveryDial4 } from "@/components/design-4/DeliveryDial4";
import { QuickActions4 } from "@/components/design-4/QuickActions4";
import { ProductCard4 } from "@/components/design-4/ProductCard4";
import { GenuinePartsCard4 } from "@/components/design-4/GenuinePartsCard4";
import { ActivityMeter4 } from "@/components/design-4/ActivityMeter4";

export default async function Design4Home() {
  const locale = await getLocale();
  const [featured, allProducts] = await Promise.all([getFeaturedCategories(10), getProducts()]);
  const categories = await Promise.all(
    featured.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  const priced = allProducts.filter((p) => p.priceSar != null);
  const outOfStock = allProducts.find((p) => p.priceSar != null && p.quantity === 0) ?? priced[2];
  const devices = [priced[0], priced[1], outOfStock].filter(Boolean);
  const catalogue = priced.slice(3, 9);

  return (
    <>
      <CategoryChips4 categories={categories} />

      <div className="lg:grid lg:grid-cols-[auto_1fr] lg:gap-8 lg:items-start">
        <DeliveryDial4 />
        <div className="flex flex-col gap-3 mt-6 lg:mt-0">
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--d4-muted)" }}>
            Quick actions
          </span>
          <QuickActions4 />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--d4-muted)" }}>
          Featured
        </span>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {devices.map((p, i) => (
            <ProductCard4 key={p.slug} product={p} featured={i === 0} />
          ))}
          <GenuinePartsCard4 />
        </div>
      </div>

      <ActivityMeter4 />

      <div className="flex flex-col gap-3">
        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--d4-muted)" }}>
          Catalogue
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {catalogue.map((p) => (
            <ProductCard4 key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
