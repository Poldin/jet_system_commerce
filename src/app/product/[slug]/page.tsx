'use client';

import { use, useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductBySlug } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  
  if (!product) {
    notFound();
  }

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>(() => {
    if (!product.variants) return {};
    const initial: { [key: string]: string } = {};
    product.variants.forEach((variant) => {
      initial[variant.id] = variant.options[0];
    });
    return initial;
  });

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity, product.variants ? selectedVariants : undefined);
  };

  const handleVariantChange = (variantId: string, value: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [variantId]: value,
    }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
        >
          <ChevronLeftIcon className="mr-2 h-4 w-4" />
          Torna ai prodotti
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg ${
                    selectedImage === index
                      ? 'ring-2 ring-blue-600'
                      : 'ring-1 ring-neutral-200 dark:ring-neutral-700'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} - Image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <p className="text-sm font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-neutral-900 dark:text-neutral-100">
              {product.name}
            </h1>
            <p className="mt-4 text-3xl font-bold text-neutral-900 dark:text-neutral-100">
              €{product.price.toFixed(2)}
            </p>
          </div>

          <div className="mb-6">
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications */}
          {product.specifications && (
            <div className="mb-6 rounded-lg border border-neutral-200 dark:border-neutral-700 p-4">
              <h3 className="mb-3 text-sm font-bold uppercase text-neutral-900 dark:text-neutral-100">
                Specifiche Tecniche
              </h3>
              <dl className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <dt className="text-neutral-600 dark:text-neutral-400 capitalize">
                      {key}:
                    </dt>
                    <dd className="font-medium text-neutral-900 dark:text-neutral-100">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-6 space-y-4">
              {product.variants.map((variant) => (
                <div key={variant.id}>
                  <label className="mb-2 block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {variant.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {variant.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleVariantChange(variant.id, option)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                          selectedVariants[variant.id] === option
                            ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                            : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Quantità
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                -
              </button>
              <span className="text-lg font-medium text-neutral-900 dark:text-neutral-100 w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full rounded-full px-8 py-4 text-sm font-medium transition-colors ${
              product.inStock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-neutral-300 text-neutral-500 cursor-not-allowed dark:bg-neutral-700 dark:text-neutral-400'
            }`}
          >
            {product.inStock ? 'Aggiungi al Carrello' : 'Non Disponibile'}
          </button>

          {/* Additional Info */}
          <div className="mt-6 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <p>✓ Consegna in 24-48h</p>
            <p>✓ Reso gratuito entro 30 giorni</p>
            <p>✓ Garanzia del produttore</p>
          </div>
        </div>
      </div>
    </div>
  );
}

