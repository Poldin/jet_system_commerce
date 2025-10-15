'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function CartSidebar() {
  const { items, isCartOpen, closeCart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-neutral-900 z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 px-6 py-4">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
            Carrello
          </h2>
          <button
            onClick={closeCart}
            className="rounded-full p-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Close Cart"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-neutral-500 dark:text-neutral-400">
                Il carrello è vuoto
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={`${item.product.id}-${index}`} className="flex gap-4">
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {item.product.name}
                        </h3>
                        {item.selectedVariants && (
                          <div className="mt-1">
                            {Object.entries(item.selectedVariants).map(([key, value]) => (
                              <p key={key} className="text-xs text-neutral-500 dark:text-neutral-400">
                                {value}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-neutral-400 hover:text-neutral-500 dark:hover:text-neutral-300"
                        aria-label="Remove item"
                      >
                        <XMarkIcon className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="h-6 w-6 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-sm text-neutral-900 dark:text-neutral-100 w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="h-6 w-6 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                        €{(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-neutral-200 dark:border-neutral-800 px-6 py-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-neutral-900 dark:text-neutral-100">
                Totale
              </span>
              <span className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                €{getTotalPrice().toFixed(2)}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block w-full rounded-full bg-blue-600 px-6 py-3 text-center text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Vai al Carrello
            </Link>
            <button
              onClick={closeCart}
              className="block w-full rounded-full border border-neutral-300 dark:border-neutral-700 px-6 py-3 text-center text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Continua lo Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

