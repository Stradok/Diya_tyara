import { getTranslations } from "next-intl/server";

export async function Footer5() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <div className="text-2xl" style={{ fontFamily: "var(--font-d5-serif)" }}>AutoParts</div>
          <p className="text-sm text-black/50 max-w-xs mt-2">{t("tagline")}</p>
        </div>
        <div className="text-xs text-black/40">
          © {year} AutoParts. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
