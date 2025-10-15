import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div>
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              JET SYSTEM
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Componenti metalmeccanici di qualità per l&apos;industria.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Shop
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Tutti i Prodotti
                </Link>
              </li>
              <li>
                <Link href="/categorie" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Categorie
                </Link>
              </li>
              <li>
                <Link href="/novita" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Novità
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Azienda
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/chi-siamo" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Chi Siamo
                </Link>
              </li>
              <li>
                <Link href="/contatti" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Contatti
                </Link>
              </li>
              <li>
                <Link href="/assistenza" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Assistenza
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Legale
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/termini" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Termini e Condizioni
                </Link>
              </li>
              <li>
                <Link href="/spedizioni" className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors">
                  Spedizioni e Resi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 dark:border-neutral-800 pt-8">
          <p className="text-sm text-neutral-600 dark:text-neutral-400 text-center">
            © {new Date().getFullYear()} JET SYSTEM. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}

