import { Search, User } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedCategories, localizeCategory } from "@/lib/data";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CartButton } from "./CartButton";

export async function Header() {
  const [t, locale, allCategories] = await Promise.all([
    getTranslations("nav"),
    getLocale(),
    getFeaturedCategories(9),
  ]);
  const desktopCategories = allCategories.slice(0, 6);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1 min-w-0 flex-1 justify-center overflow-x-auto">
            {desktopCategories.map((c) => {
              const cat = localizeCategory(c, locale);
              return (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="shrink-0 px-3 py-2 text-sm font-medium text-foreground/80 hover:text-accent transition-colors whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              );
            })}
            <Link
              href="/categories"
              className="shrink-0 px-3 py-2 text-sm font-medium text-muted hover:text-accent transition-colors whitespace-nowrap"
            >
              {t("allCategories")}
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/search"
              aria-label={t("search")}
              className="flex items-center justify-center size-9 rounded-full hover:bg-surface transition-colors"
            >
              <Search className="size-[18px]" strokeWidth={1.75} />
            </Link>
            <span
              aria-label={t("account")}
              className="hidden sm:flex items-center justify-center size-9 rounded-full hover:bg-surface transition-colors cursor-not-allowed opacity-60"
              title={t("account")}
            >
              <User className="size-[18px]" strokeWidth={1.75} />
            </span>
            <CartButton />
            <span className="w-px h-6 bg-border mx-1 hidden sm:block" />
            <LanguageSwitcher />
          </div>
        </div>

        <nav className="lg:hidden flex items-center gap-1 overflow-x-auto pb-3 -mt-1 scrollbar-none">
          {allCategories.map((c) => {
            const cat = localizeCategory(c, locale);
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="px-3 py-1.5 text-sm font-medium rounded-full border border-border text-foreground/80 hover:text-accent hover:border-accent/60 transition-colors whitespace-nowrap shrink-0"
              >
                {cat.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
