import { PortalHero } from "@/components/home/PortalHero";
import { StatementFold } from "@/components/home/StatementFold";
import { CatalogueSection } from "@/components/home/CatalogueSection";
import { TrustBadges } from "@/components/home/TrustBadges";
import { CategoryRoster } from "@/components/home/CategoryRoster";
import { ServiceTable } from "@/components/home/ServiceTable";
import { FAQAccordion } from "@/components/home/FAQAccordion";
import { CloseSection } from "@/components/home/CloseSection";
import { getProducts } from "@/lib/data";

export default async function HomePage() {
  const allProducts = await getProducts();
  const deckProducts = allProducts.filter((p) => p.priceSar != null).slice(0, 8);

  return (
    <main className="flex-1">
      <PortalHero />
      <StatementFold />
      <CatalogueSection products={deckProducts} />
      <TrustBadges />
      <CategoryRoster />
      <ServiceTable />
      <FAQAccordion />
      <CloseSection />
    </main>
  );
}
