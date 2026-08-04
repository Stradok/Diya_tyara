import { Search } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CartButton } from "./CartButton";
import { NavOverlay } from "./NavOverlay";

export async function Header() {
  const [t, locale, allCategories] = await Promise.all([
    getTranslations("nav"),
    getLocale(),
    getFeaturedCategories(12),
  ]);

  const categories = await Promise.all(
    allCategories.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[58px] bg-background/70 backdrop-blur-[14px] border-b border-border">
      <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <Logo />

        <div className="flex items-center gap-1">
          <NavOverlay categories={categories} />
          <Link
            href="/search"
            aria-label={t("search")}
            className="hidden sm:flex items-center justify-center size-9 hover:text-accent transition-colors"
          >
            <Search className="size-[17px]" strokeWidth={1.5} />
          </Link>
          <CartButton />
          <span className="w-px h-5 bg-border mx-1 hidden sm:block" />
          <LanguageSwitcher />
          <Link
            href="/categories"
            className="hidden md:inline-flex items-center rounded-full border border-accent/50 text-accent label-caps text-[10.5px] px-4 py-2 ms-1 hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {t("allCategories")}
          </Link>
        </div>
      </div>
    </header>
  );
}
