import { Playfair_Display, Inter } from "next/font/google";
import { Header5 } from "@/components/design-5/Header5";
import { Footer5 } from "@/components/design-5/Footer5";
import "@/components/design-5/design5.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-d5-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-d5-body" });

export default function Design5Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`min-h-dvh flex flex-col bg-white text-black ${serif.variable} ${sans.variable}`} style={{ fontFamily: "var(--font-d5-body)" }}>
      {children}
    </div>
  );
}
