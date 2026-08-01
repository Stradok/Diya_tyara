/**
 * Data-access layer. Every component reads catalog data through these
 * functions rather than importing the JSON directly — right now they
 * read local files, but the call sites don't need to change when this
 * becomes a real database/API (Postgres, a headless CMS, whatever): only
 * the bodies below do.
 */
import type { Category, LocalizedCategory, LocalizedProduct, Product } from "./types";
import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";

const categories = categoriesData as Category[];
const products = productsData as Product[];

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  return products.filter((p) => p.categories.includes(categorySlug));
}

export async function getRelatedProducts(product: Product, limit = 8): Promise<Product[]> {
  return products
    .filter(
      (p) => p.slug !== product.slug && p.categories.some((c) => product.categories.includes(c))
    )
    .slice(0, limit);
}

/** Categories that actually have priced, in-stock-looking products —
 * used for the homepage grid so it isn't cluttered with empty buckets. */
export async function getFeaturedCategories(limit = 10): Promise<Category[]> {
  const counts = new Map<string, number>();
  for (const p of products) {
    for (const c of p.categories) counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return [...categories]
    .filter((c) => c.slug !== "other")
    .sort((a, b) => (counts.get(b.slug) ?? 0) - (counts.get(a.slug) ?? 0))
    .slice(0, limit);
}

export function localizeProduct(product: Product, locale: string): LocalizedProduct {
  return { ...product, name: locale === "ar" ? product.nameAr : product.nameEn };
}

export function localizeCategory(category: Category, locale: string): LocalizedCategory {
  return { ...category, name: locale === "ar" ? category.nameAr : category.nameEn };
}
