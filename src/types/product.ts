export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  inStock: boolean;
  specifications?: {
    material?: string;
    dimensions?: string;
    weight?: string;
    tolerance?: string;
    finish?: string;
    [key: string]: string | undefined;
  };
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  name: string;
  options: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: { [key: string]: string };
}

