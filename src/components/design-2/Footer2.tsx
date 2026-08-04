import { getTranslations } from "next-intl/server";
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";

export async function Footer2() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 flex flex-col gap-5">
          <span className="text-4xl sm:text-5xl font-bold tracking-[-0.05em] leading-[0.9]">AutoParts.</span>
          <p className="text-[#a3a3a3] max-w-sm leading-relaxed">{t("tagline")}</p>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#737373]">Socials</span>
          <a href="#" className="text-sm hover:opacity-60 transition-opacity w-fit">Instagram</a>
          <a href="#" className="text-sm hover:opacity-60 transition-opacity w-fit">X</a>
          <a href="#" className="text-sm hover:opacity-60 transition-opacity w-fit">YouTube</a>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#737373]">Contact</span>
          <a href="#" className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity w-fit">
            <Phone className="size-4" strokeWidth={1.5} /> +966 00 000 0000
          </a>
          <a href="#" className="flex items-center gap-2 text-sm hover:opacity-60 transition-opacity w-fit">
            <Mail className="size-4" strokeWidth={1.5} /> hello@autoparts.sa
          </a>
          <span className="flex items-center gap-2 text-sm text-[#a3a3a3] w-fit">
            <MapPin className="size-4" strokeWidth={1.5} /> Riyadh, KSA
          </span>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px] text-[#737373]">
          <span>
            © {year} AutoParts. {t("rights")}
          </span>
          <Link href="/" className="hover:text-white transition-colors">
            ← Back to original site
          </Link>
        </div>
      </div>
    </footer>
  );
}
