import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-neutral-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Componenti Metalmeccanici di Precisione
            </h1>
            <p className="mt-6 text-lg text-neutral-300">
              Fornitura di componenti industriali di alta qualità per ogni esigenza. 
              Cuscinetti, flange, viteria, guarnizioni e molto altro.
            </p>
            <div className="mt-10 flex gap-4">
              <Link
                href="#prodotti"
                className="rounded-full bg-white px-8 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-100 transition-colors"
              >
                Scopri i Prodotti
              </Link>
              <Link
                href="/contatti"
                className="rounded-full border border-white px-8 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Contattaci
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 mix-blend-multiply" />
      </section>

      {/* Products Grid */}
      <section id="prodotti" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            I Nostri Prodotti
          </h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Componenti certificati e testati per garantire massima affidabilità
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-neutral-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Qualità Certificata
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                Tutti i nostri prodotti sono certificati secondo normative internazionali
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Consegna Rapida
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                Spedizione veloce in tutta Italia con corrieri espressi
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Assistenza Tecnica
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                Supporto tecnico specializzato per la scelta dei componenti
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
