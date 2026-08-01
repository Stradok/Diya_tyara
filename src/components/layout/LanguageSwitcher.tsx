"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: next })}
      className="text-sm font-medium tracking-wide text-foreground/80 hover:text-accent transition-colors px-2 py-1 rounded-md border border-border hover:border-accent/60 cursor-pointer"
      aria-label="Switch language"
    >
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
