'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Se il prodotto ha varianti, usa la prima opzione di default
    const defaultVariants = product.variants?.reduce((acc, variant) => {
      acc[variant.id] = variant.options[0];
      return acc;
    }, {} as { [key: string]: string });

    addToCart(product, 1, defaultVariants);
  };

  return (
    <div className="group">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="text-sm font-bold text-white">Esaurito</span>
            </div>
          )}
          
          {/* Quick Add Button - appears on hover */}
          {product.inStock && (
            <button
              onClick={handleAddToCart}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600"
              aria-label="Aggiungi al carrello"
            >
              <ShoppingCartIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </Link>
      
      <div className="mt-4 space-y-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 line-clamp-2 group-hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase">
          {product.category}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
            €{product.price.toFixed(2)}
          </p>
          
          {/* Mobile Add Button - always visible on mobile */}
          {product.inStock && (
            <button
              onClick={handleAddToCart}
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label="Aggiungi al carrello"
            >
              <ShoppingCartIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

