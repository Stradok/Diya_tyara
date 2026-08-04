import { getTranslations } from "next-intl/server";

export async function Footer3() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/[0.145]">
      <div className="mx-auto max-w-7xl px-6 sm:px-14 py-16 grid sm:grid-cols-3 gap-10">
        <div className="flex flex-col gap-3">
          <span className="text-white text-[20px] font-medium tracking-[-0.02em]">AutoParts</span>
          <p className="text-sm text-[#999999] max-w-xs">{t("tagline")}</p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-[family-name:var(--font-d3-mono)] text-[12px] uppercase tracking-wide text-[#999999]">{t("usefulLinks")}</span>
          <a href="#" className="text-sm text-white/80 hover:text-white transition-colors w-fit">{t("aboutUs")}</a>
          <a href="#" className="text-sm text-white/80 hover:text-white transition-colors w-fit">{t("privacyPolicy")}</a>
          <a href="#" className="text-sm text-white/80 hover:text-white transition-colors w-fit">{t("returnsPolicy")}</a>
        </div>
        <div className="flex flex-col gap-2 sm:items-end sm:text-end">
          <span className="font-[family-name:var(--font-d3-mono)] text-[12px] uppercase tracking-wide text-[#999999]">{t("commercialRegister")}</span>
          <span className="font-[family-name:var(--font-d3-mono)] text-sm text-white">0000000000</span>
        </div>
      </div>
      <div className="border-t border-white/[0.145]">
        <div className="mx-auto max-w-7xl px-6 sm:px-14 py-5 font-[family-name:var(--font-d3-mono)] text-xs text-[#999999] text-center">
          © {year} AutoParts. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
