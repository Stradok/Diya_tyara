import type { Metadata } from "next";
import { Sora, Syne, El_Messiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { MotionGate } from "@/components/layout/MotionGate";
import "../globals.css";

const bodyFont = Sora({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const displayFont = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const bodyFontAr = IBM_Plex_Sans_Arabic({
  variable: "--font-body-ar",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
});

const displayFontAr = El_Messiri({
  variable: "--font-display-ar",
  subsets: ["arabic"],
  weight: ["600", "700"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${bodyFont.variable} ${displayFont.variable} ${bodyFontAr.variable} ${displayFontAr.variable} h-full antialiased`}
    >
      <body
        className={`min-h-full flex flex-col bg-background text-foreground ${
          locale === "ar" ? "font-arabic" : "font-sans"
        }`}
      >
        <MotionGate />
        <NextIntlClientProvider>
          <CartProvider>
            <Header />
            <div className="flex-1 flex flex-col pt-[58px]">{children}</div>
            <Footer />
            <WhatsAppFloatingButton />
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
