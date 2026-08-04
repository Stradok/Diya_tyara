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
      className="label-caps text-[10.5px] text-foreground/80 hover:text-accent transition-colors px-3 py-2 cursor-pointer"
      aria-label="Switch language"
    >
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
