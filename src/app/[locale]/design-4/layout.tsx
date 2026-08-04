import { Familjen_Grotesk, Karla, JetBrains_Mono } from "next/font/google";
import { getLocale } from "next-intl/server";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { TopBar4 } from "@/components/design-4/TopBar4";
import { BottomTabBar4 } from "@/components/design-4/BottomTabBar4";
import "@/components/design-4/design4.css";

const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-d4-display" });
const body = Karla({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-d4-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-d4-mono" });

export default async function Design4Layout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const featured = await getFeaturedCategories(10);
  const categories = await Promise.all(
    featured.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  return (
    <div className={`design4-root min-h-dvh flex justify-center ${display.variable} ${body.variable} ${mono.variable}`} style={{ fontFamily: "var(--font-d4-body)" }}>
      <div className="w-full max-w-[440px] md:max-w-3xl lg:max-w-5xl xl:max-w-6xl min-h-dvh flex flex-col">
        <TopBar4 categories={categories} />
        <main className="flex-1 flex flex-col px-5 sm:px-8 lg:px-12 py-6 lg:py-10 gap-6 lg:gap-10">{children}</main>
        <BottomTabBar4 />
      </div>
    </div>
  );
}
