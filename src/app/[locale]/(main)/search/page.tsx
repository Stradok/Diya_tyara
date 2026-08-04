import { getProducts } from "@/lib/data";
import { SearchClient } from "@/components/product/SearchClient";

export default async function SearchPage() {
  const products = await getProducts();
  return (
    <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-16">
      <SearchClient products={products} />
    </main>
  );
}
