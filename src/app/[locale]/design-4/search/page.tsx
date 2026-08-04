import { getProducts } from "@/lib/data";
import { SearchClient4 } from "@/components/design-4/SearchClient4";

export default async function Design4Search() {
  const products = await getProducts();
  return <SearchClient4 products={products} />;
}
