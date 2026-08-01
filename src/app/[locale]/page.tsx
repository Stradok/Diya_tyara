import { getLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustBadges } from "@/components/home/TrustBadges";
import { FAQAccordion } from "@/components/home/FAQAccordion";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";

export default async function HomePage() {
  const locale = await getLocale();
  const topCategories = (await getFeaturedCategories(4)).filter((c) => c.slug !== "other");

  const sections = await Promise.all(
    topCategories.map(async (c) => ({
      category: localizeCategory(c, locale),
      products: (await getProductsByCategory(c.slug)).slice(0, 10),
    }))
  );

  return (
    <main className="flex-1">
      <Hero />
      <CategoryGrid />
      {sections.map(({ category, products }, i) => (
        <div key={category.slug}>
          <ProductCarousel title={category.name} products={products} categorySlug={category.slug} />
          {i === 1 && <HowItWorks />}
        </div>
      ))}
      <TrustBadges />
      <FAQAccordion />
    </main>
  );
}
