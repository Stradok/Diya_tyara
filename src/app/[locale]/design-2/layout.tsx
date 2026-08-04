import { Inter } from "next/font/google";
import { getLocale } from "next-intl/server";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { DifferenceCursor } from "@/components/design-2/DifferenceCursor";
import { Header2 } from "@/components/design-2/Header2";
import { Footer2 } from "@/components/design-2/Footer2";
import "@/components/design-2/design2.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default async function Design2Layout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const featured = await getFeaturedCategories(12);
  const categories = await Promise.all(
    featured.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  return (
    <div className={`design2-root min-h-dvh flex flex-col bg-white text-black ${inter.className}`}>
      <DifferenceCursor />
      <Header2 categories={categories} />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer2 />
    </div>
  );
}
