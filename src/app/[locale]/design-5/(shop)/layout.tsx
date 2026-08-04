import { Header5 } from "@/components/design-5/Header5";
import { Footer5 } from "@/components/design-5/Footer5";

export default function Design5ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header5 />
      <main className="flex-1">{children}</main>
      <Footer5 />
    </>
  );
}
