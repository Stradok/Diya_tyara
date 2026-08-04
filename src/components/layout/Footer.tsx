import { getTranslations } from "next-intl/server";
import { Logo } from "./Logo";

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid sm:grid-cols-3 gap-10">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-sm text-muted max-w-xs">{t("tagline")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="label-caps text-[10.5px] text-muted-2">{t("usefulLinks")}</span>
          <a href="#" className="text-sm text-muted hover:text-accent transition-colors w-fit">
            {t("aboutUs")}
          </a>
          <a href="#" className="text-sm text-muted hover:text-accent transition-colors w-fit">
            {t("privacyPolicy")}
          </a>
          <a href="#" className="text-sm text-muted hover:text-accent transition-colors w-fit">
            {t("returnsPolicy")}
          </a>
        </div>

        <div className="flex flex-col gap-2 sm:items-end sm:text-end">
          <span className="label-caps text-[10.5px] text-muted-2">{t("commercialRegister")}</span>
          <span className="font-mono text-sm">0000000000</span>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-muted-2 text-center">
          © {year} AutoParts. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
