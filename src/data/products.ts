import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Cuscinetto a Sfere SKF 6205',
    slug: 'cuscinetto-sfere-skf-6205',
    description: 'Cuscinetto a sfere radiali a una corona di sfere, alta precisione e affidabilità. Ideale per applicazioni industriali ad alta velocità e carichi moderati.',
    price: 24.50,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    category: 'Cuscinetti',
    inStock: true,
    specifications: {
      material: 'Acciaio al Cromo',
      dimensions: 'Ø25 x Ø52 x 15mm',
      weight: '0.13 kg',
      tolerance: 'ABEC-3',
      finish: 'Standard',
    },
    variants: [
      {
        id: 'seal',
        name: 'Tipo Tenuta',
        options: ['Aperto', '2RS (Schermato)', '2Z (Sigillato)'],
      },
    ],
  },
  {
    id: '2',
    name: 'Flangia in Acciaio ANSI B16.5',
    slug: 'flangia-acciaio-ansi-b16-5',
    description: 'Flangia saldata per collegamento di tubazioni in acciaio al carbonio secondo normativa ANSI B16.5. Classe 150, finitura a macchina con superficie piatta.',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    category: 'Flange',
    inStock: true,
    specifications: {
      material: 'Acciaio al Carbonio A105',
      dimensions: 'DN 50 (2")',
      weight: '1.8 kg',
      tolerance: 'ANSI B16.5 Class 150',
      finish: 'Machined Face',
    },
    variants: [
      {
        id: 'size',
        name: 'Diametro Nominale',
        options: ['DN 25 (1")', 'DN 50 (2")', 'DN 80 (3")', 'DN 100 (4")'],
      },
      {
        id: 'pressure',
        name: 'Classe Pressione',
        options: ['Class 150', 'Class 300', 'Class 600'],
      },
    ],
  },
  {
    id: '3',
    name: 'Vite a Testa Esagonale M12x80',
    slug: 'vite-testa-esagonale-m12x80',
    description: 'Vite a testa esagonale in acciaio ad alta resistenza, classe 8.8. Filettatura metrica completa, ideale per applicazioni strutturali e assemblaggi meccanici.',
    price: 0.85,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    ],
    category: 'Viteria',
    inStock: true,
    specifications: {
      material: 'Acciaio 8.8',
      dimensions: 'M12 x 80mm',
      weight: '0.045 kg',
      tolerance: 'ISO 4017',
      finish: 'Zincato Bianco',
    },
    variants: [
      {
        id: 'length',
        name: 'Lunghezza',
        options: ['40mm', '60mm', '80mm', '100mm', '120mm'],
      },
    ],
  },
  {
    id: '4',
    name: 'Guarnizione in Grafite Spiralata',
    slug: 'guarnizione-grafite-spiralata',
    description: 'Guarnizione spiralata in grafite con anello interno in acciaio inox. Adatta per alte temperature e pressioni, resistente a sostanze chimiche aggressive.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    category: 'Guarnizioni',
    inStock: true,
    specifications: {
      material: 'Grafite + SS304',
      dimensions: 'DN 50 PN16',
      weight: '0.08 kg',
      tolerance: 'DIN 2690',
      finish: 'Grafite Espansa',
    },
    variants: [
      {
        id: 'size',
        name: 'Diametro Nominale',
        options: ['DN 25', 'DN 50', 'DN 80', 'DN 100'],
      },
    ],
  },
  {
    id: '5',
    name: 'Cinghia Trapezoidale SPA 1320',
    slug: 'cinghia-trapezoidale-spa-1320',
    description: 'Cinghia trapezoidale sezione SPA per trasmissione di potenza. Elevata resistenza all\'usura, basse vibrazioni e lunga durata operativa.',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    category: 'Trasmissioni',
    inStock: true,
    specifications: {
      material: 'Gomma + Poliestere',
      dimensions: 'SPA - 1320mm Lp',
      weight: '0.35 kg',
      tolerance: 'ISO 4184',
      finish: 'Standard',
    },
    variants: [
      {
        id: 'length',
        name: 'Lunghezza Primitiva',
        options: ['1120mm', '1320mm', '1520mm', '1720mm'],
      },
    ],
  },
  {
    id: '6',
    name: 'O-Ring NBR 70 Shore',
    slug: 'o-ring-nbr-70-shore',
    description: 'O-Ring in gomma nitrilica NBR, durezza 70 Shore A. Ottima resistenza a oli minerali, grassi e carburanti. Range temperatura: -30°C a +100°C.',
    price: 1.20,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    category: 'Guarnizioni',
    inStock: true,
    specifications: {
      material: 'NBR 70 Shore A',
      dimensions: 'Ø20 x 2.5mm',
      weight: '0.002 kg',
      tolerance: 'ISO 3601',
      finish: 'Standard Black',
    },
    variants: [
      {
        id: 'size',
        name: 'Diametro Interno',
        options: ['Ø10mm', 'Ø15mm', 'Ø20mm', 'Ø25mm', 'Ø30mm'],
      },
    ],
  },
  {
    id: '7',
    name: 'Valvola a Sfera in Acciaio Inox',
    slug: 'valvola-sfera-acciaio-inox',
    description: 'Valvola a sfera passaggio totale in acciaio inox 316. Tenuta PTFE, leva di comando manuale. Certificata per applicazioni industriali e chimiche.',
    price: 156.00,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    ],
    category: 'Valvole',
    inStock: true,
    specifications: {
      material: 'Acciaio Inox 316',
      dimensions: 'DN 25 (1") PN40',
      weight: '0.65 kg',
      tolerance: 'ISO 5211',
      finish: 'Lucidato',
    },
    variants: [
      {
        id: 'size',
        name: 'Diametro Nominale',
        options: ['DN 15 (1/2")', 'DN 20 (3/4")', 'DN 25 (1")', 'DN 32 (1 1/4")'],
      },
      {
        id: 'connection',
        name: 'Tipo Connessione',
        options: ['Filettata', 'Flangiata', 'A Saldare'],
      },
    ],
  },
  {
    id: '8',
    name: 'Giunto Elastico a Ganasce',
    slug: 'giunto-elastico-ganasce',
    description: 'Giunto elastico a ganasce tipo Bowex per trasmissione di coppia. Assorbe vibrazioni e disallineamenti, manutenzione ridotta.',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    ],
    category: 'Giunti',
    inStock: true,
    specifications: {
      material: 'Ghisa GG25 + Poliuretano',
      dimensions: 'Ø80mm',
      weight: '1.2 kg',
      tolerance: 'DIN 740',
      finish: 'Verniciato',
    },
    variants: [
      {
        id: 'bore',
        name: 'Foro Albero',
        options: ['Ø25mm', 'Ø28mm', 'Ø30mm', 'Ø35mm'],
      },
    ],
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((product) => product.slug === slug);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

