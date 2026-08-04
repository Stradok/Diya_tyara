import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function Logo() {
  const t = await getTranslations("portal");
  return (
    <Link href="/" className="flex items-center shrink-0 group">
      <span className="font-display text-[15px] font-bold tracking-[-0.02em]">
        {t("wordmarkStart")}
        {t("wordmarkEnd")}
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
