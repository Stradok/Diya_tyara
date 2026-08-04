import { getProducts } from "@/lib/data";
import { SearchClient5 } from "@/components/design-5/SearchClient5";
import { BlobCursorDot } from "@/components/design-5/BlobCursorDot";

export default async function Design5Search() {
  const products = await getProducts();
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <BlobCursorDot />
      <SearchClient5 products={products} />
    </div>
  );
}
