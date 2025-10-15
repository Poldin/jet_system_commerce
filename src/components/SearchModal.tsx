'use client';

import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { products } from '@/data/products';
import { Product } from '@/types/product';
import Link from 'next/link';
import Image from 'next/image';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        Object.values(product.specifications || {}).some((value) =>
          value?.toLowerCase().includes(query)
        )
    );

    setSearchResults(results);
  }, [searchQuery]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchQuery('');
      setSearchResults([]);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Search Modal */}
      <div className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-neutral-900 shadow-xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Search Input */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <MagnifyingGlassIcon className="h-6 w-6 text-neutral-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca prodotti, categorie..."
              className="w-full rounded-full bg-neutral-100 dark:bg-neutral-800 py-4 pl-12 pr-12 text-neutral-900 dark:text-neutral-100 placeholder-neutral-500 dark:placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              autoFocus
            />
            <button
              onClick={onClose}
              className="absolute inset-y-0 right-0 flex items-center pr-4"
              aria-label="Close search"
            >
              <XMarkIcon className="h-6 w-6 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300" />
            </button>
          </div>

          {/* Search Results */}
          {searchQuery.trim() && (
            <div className="mt-6 max-h-[60vh] overflow-y-auto">
              {searchResults.length > 0 ? (
                <div>
                  <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {searchResults.length} {searchResults.length === 1 ? 'risultato' : 'risultati'}
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={onClose}
                        className="flex gap-4 rounded-lg border border-neutral-200 dark:border-neutral-700 p-3 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                      >
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 uppercase">
                            {product.category}
                          </p>
                          <p className="mt-1 text-base font-bold text-neutral-900 dark:text-neutral-100">
                            €{product.price.toFixed(2)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-neutral-600 dark:text-neutral-400">
                    Nessun prodotto trovato per &quot;{searchQuery}&quot;
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Suggestions when empty */}
          {!searchQuery.trim() && (
            <div className="mt-6">
              <p className="mb-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Categorie Popolari
              </p>
              <div className="flex flex-wrap gap-2">
                {['Cuscinetti', 'Flange', 'Viteria', 'Guarnizioni', 'Valvole', 'Trasmissioni'].map(
                  (category) => (
                    <button
                      key={category}
                      onClick={() => setSearchQuery(category)}
                      className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

