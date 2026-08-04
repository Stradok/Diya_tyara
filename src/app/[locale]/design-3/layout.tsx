import { Inter, Geist_Mono } from "next/font/google";
import { Header3 } from "@/components/design-3/Header3";
import { Footer3 } from "@/components/design-3/Footer3";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-d3-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-d3-mono" });

export default function Design3Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${geistMono.variable} min-h-dvh flex flex-col bg-black text-white`} style={{ fontFamily: "var(--font-d3-sans)" }}>
      <Header3 />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer3 />
    </div>
  );
}
