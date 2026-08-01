export interface Category {
  slug: string;
  nameEn: string;
  nameAr: string;
}

export interface Product {
  slug: string;
  partNumber: string;
  nameEn: string;
  nameAr: string;
  categories: string[];
  fits: string[];
  years: string[];
  engines: string[];
  materials: string[];
  quantity: number;
  priceSar: number | null;
  compareAtPriceSar: number | null;
  imageUrl: string | null;
}

export interface LocalizedProduct extends Product {
  name: string;
}

export interface LocalizedCategory extends Category {
  name: string;
}
