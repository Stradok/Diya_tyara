import { getProducts } from "@/lib/data";
import { SearchClient3 } from "@/components/design-3/SearchClient3";

export default async function Design3Search() {
  const products = await getProducts();
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto pt-36 px-6 pb-24">
      <SearchClient3 products={products} />
    </main>
  );
}
