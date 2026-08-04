import { getProducts } from "@/lib/data";
import { SearchClient2 } from "@/components/design-2/SearchClient2";

export default async function Design2Search() {
  const products = await getProducts();
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto pt-32 px-6 pb-24">
      <SearchClient2 products={products} />
    </main>
  );
}
