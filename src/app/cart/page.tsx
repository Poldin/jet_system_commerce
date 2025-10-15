'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { XMarkIcon, ChevronLeftIcon } from '@heroicons/react/24/outline';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Il Carrello è Vuoto
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            Non hai ancora aggiunto prodotti al carrello
          </p>
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <ChevronLeftIcon className="mr-2 h-4 w-4" />
            Continua lo Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            Carrello
          </h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            {items.length} {items.length === 1 ? 'prodotto' : 'prodotti'}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
        >
          Svuota carrello
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={`${item.product.id}-${index}`}
                className="flex gap-4 rounded-lg border border-neutral-200 dark:border-neutral-700 p-4"
              >
                <Link href={`/product/${item.product.slug}`} className="flex-shrink-0">
                  <div className="relative h-32 w-32 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between">
                    <div className="flex-1">
                      <Link href={`/product/${item.product.slug}`}>
                        <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:underline">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400 uppercase">
                        {item.product.category}
                      </p>
                      {item.selectedVariants && (
                        <div className="mt-2">
                          {Object.entries(item.selectedVariants).map(([key, value]) => (
                            <p key={key} className="text-sm text-neutral-600 dark:text-neutral-400">
                              {value}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-neutral-400 hover:text-neutral-500 dark:hover:text-neutral-300 transition-colors"
                      aria-label="Remove item"
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-base text-neutral-900 dark:text-neutral-100 w-10 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/"
            className="mt-6 inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
          >
            <ChevronLeftIcon className="mr-2 h-4 w-4" />
            Continua lo Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 p-6 sticky top-4">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Riepilogo Ordine
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">Subtotale</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  €{getTotalPrice().toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">Spedizione</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  Calcolata al checkout
                </span>
              </div>
              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-3 flex justify-between">
                <span className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Totale
                </span>
                <span className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                  €{getTotalPrice().toFixed(2)}
                </span>
              </div>
            </div>

            <button className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors mb-3">
              Procedi al Checkout
            </button>

            <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
              <p>✓ Pagamento sicuro</p>
              <p>✓ Consegna in 24-48h</p>
              <p>✓ Reso gratuito entro 30 giorni</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

