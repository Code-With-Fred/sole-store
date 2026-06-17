import type { Product } from './types';

// Unsplash CDN — direct photo IDs, no API key needed, stable URLs
const u = (id: string, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=entropy&auto=format&q=80`;

// ─── CURATED SHOE PHOTO POOLS (one pool per category) ────────────────────────
// Each pool has 6 images; products in the same category rotate the start index
// so every product card leads with a different hero shot.

const SNEAKER = [
  u('1542291026-7eec264c27ff'),    // Nike orange product shot
  u('1560769629-975ec94e6a86'),    // colourful pair on pavement
  u('1491553895911-0055eca6402d'), // blue & white low-top
  u('1600185365926-3a2ce3cdb9eb'), // white sneaker pair on white
  u('1606107557195-0e29a4b5b4aa'), // dark tonal sneaker
  u('1595950653106-6c9ebd614d3a'), // grey training shoe side
];

const RUNNING = [
  u('1539185441755-769473a23570'),  // running shoes on track
  u('1542291026-7eec264c27ff'),     // bright studio product (shared)
  u('1560769629-975ec94e6a86'),     // pair on pavement
  u('1491553895911-0055eca6402d'),  // low-top side profile
  u('1595950653106-6c9ebd614d3a'),  // grey trainer silhouette
  u('1600185365926-3a2ce3cdb9eb'),  // clean white pair
];

const FORMAL = [
  u('1531310197839-ccf54634509e'),  // brown leather Oxford on wooden floor
  u('1533867617858-e7b97e060509'),  // brown double monk strap
  u('1533867617858-e7b97e060509'),  // monk strap — alternate crop
  u('1543508282-6319a3e2621f'),     // clean low-top dress shoe
  u('1531310197839-ccf54634509e'),  // Oxford — alternate crop
  u('1531310197839-ccf54634509e'),  // Oxford — alternate crop
];

const BOOTS = [
  u('1529810313688-44ea1c2d81d3'),  // olive high-top boot (water splash)
  u('1520639888713-7851133b1ed0'),  // tan leather boot pair
  u('1511556532299-8f662fc26c06'),  // chelsea boot side view
  u('1518894781321-630e638d0742'),  // lace-up boot on stone step
  u('1529810313688-44ea1c2d81d3'),  // olive boot — alternate crop
  u('1520639888713-7851133b1ed0'),  // tan leather — alternate crop
];

const SANDALS = [
  u('1603487742131-4160ec999306'),  // leather sandal flat
  u('1562273138-f46be4ebdf33'),     // minimal strap sandal
  u('1535043934128-cf0b28d52f95'),  // cream stiletto sandal — open-toe
  u('1603487742131-4160ec999306'),  // leather sandal — alternate crop
  u('1562273138-f46be4ebdf33'),     // minimal strap — alternate crop
  u('1535043934128-cf0b28d52f95'),  // cream stiletto — alternate crop
];

// helper: rotate a pool by `offset` so each product starts on a different image
const rot = (pool: string[], offset: number) => {
  const n = pool.length;
  return Array.from({ length: n }, (_, i) => pool[(i + offset) % n]);
};

// ─── SITE-WIDE SHARED IMAGES ─────────────────────────────────────────────────

export const LIFESTYLE_IMAGES = [
  u('1560769629-975ec94e6a86',    1200, 800),  // wide sneaker pair
  u('1491553895911-0055eca6402d', 1200, 800),  // wide blue sneaker
  u('1542291026-7eec264c27ff',     800, 1000), // tall Nike orange
  u('1608629397316-f7cfe49bdf1f',  800, 1000), // tall ankle boot
  u('1600185365926-3a2ce3cdb9eb', 1200, 800),  // wide white sneakers
  u('1595950653106-6c9ebd614d3a',  800, 1000), // tall grey trainer
];

// Hero: wide landscape for full-bleed background
export const HERO_IMAGES = [
  u('1542291026-7eec264c27ff',    1600, 900),  // Nike orange — full bleed
  u('1560769629-975ec94e6a86',    1600, 900),  // colourful pair on pavement
];

export const CATEGORY_IMAGES: Record<string, string> = {
  sneakers: u('1600185365926-3a2ce3cdb9eb', 600, 700),
  running:  u('1539185441755-769473a23570', 600, 700),
  formal:   u('1531310197839-ccf54634509e', 600, 700),
  boots:    u('1529810313688-44ea1c2d81d3', 600, 700),
  sandals:  u('1603487742131-4160ec999306', 600, 700),
};

export const EDITORIAL_IMAGE = u('1531310197839-ccf54634509e', 800, 960);

const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'atlas-low-obsidian',
    name: 'Atlas Low',
    brand: 'SOLE',
    category: 'sneakers',
    price: 185,
    description:
      'A clean, pared-back silhouette built for everyday wear. Full-grain leather upper, vulcanised rubber sole, and a barely-there cushioning profile that keeps you close to the ground.',
    images: rot(SNEAKER, 0),
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Obsidian', hex: '#0A0A0A' },
      { name: 'Chalk', hex: '#F4F4F4' },
    ],
    rating: 4.8,
    reviewCount: 312,
    isNew: true,
    isBestseller: true,
    stock: 24,
  },
  {
    id: '2',
    slug: 'meridian-runner-white',
    name: 'Meridian Runner',
    brand: 'SOLE',
    category: 'running',
    price: 220,
    compareAtPrice: 265,
    description:
      'Precision-engineered for distance. A dual-density foam midsole absorbs impact while a woven mesh upper keeps airflow optimal for long sessions.',
    images: rot(RUNNING, 0),
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Slate', hex: '#A1A1A1' },
    ],
    rating: 4.6,
    reviewCount: 198,
    isBestseller: true,
    stock: 18,
  },
  {
    id: '3',
    slug: 'cabinet-oxford-black',
    name: 'Cabinet Oxford',
    brand: 'SOLE',
    category: 'formal',
    price: 340,
    description:
      'A benchmark dress shoe. Goodyear welted, full-length leather insole, and a hand-polished calfskin upper. Structured enough for boardrooms, refined enough for galleries.',
    images: rot(FORMAL, 0),
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Black', hex: '#0A0A0A' },
      { name: 'Cognac', hex: '#8B4513' },
    ],
    rating: 4.9,
    reviewCount: 87,
    isBestseller: true,
    stock: 9,
  },
  {
    id: '4',
    slug: 'terrain-boot-charcoal',
    name: 'Terrain Boot',
    brand: 'SOLE',
    category: 'boots',
    price: 295,
    description:
      "Built for terrain that doesn't care about your schedule. Waterproof nubuck upper, Vibram outsole, and a cushioned footbed that goes from trails to tables.",
    images: rot(BOOTS, 0),
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Charcoal', hex: '#3D3D3D' },
      { name: 'Sand', hex: '#C2B280' },
    ],
    rating: 4.7,
    reviewCount: 143,
    isNew: true,
    stock: 31,
  },
  {
    id: '5',
    slug: 'drift-sandal-natural',
    name: 'Drift Sandal',
    brand: 'SOLE',
    category: 'sandals',
    price: 125,
    description:
      'Minimal by design. A single-piece leather footbed and adjustable strap system that molds to your foot within days.',
    images: rot(SANDALS, 0),
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Natural', hex: '#D4B896' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.5,
    reviewCount: 64,
    stock: 45,
  },
  {
    id: '6',
    slug: 'phantom-high-white',
    name: 'Phantom High',
    brand: 'SOLE',
    category: 'sneakers',
    price: 210,
    compareAtPrice: 240,
    description:
      'A high-top silhouette with court DNA. Tumbled leather panels, contrast stitching, and a cupsole that grounds you without weighing you down.',
    images: rot(SNEAKER, 2),
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Ink', hex: '#0A0A0A' },
    ],
    rating: 4.7,
    reviewCount: 229,
    isBestseller: true,
    stock: 17,
  },
  {
    id: '7',
    slug: 'pace-runner-graphite',
    name: 'Pace Runner',
    brand: 'SOLE',
    category: 'running',
    price: 175,
    description:
      'Responsive and reliable. A carbon-reinforced plate in the midsole propels each stride while the engineered knit hugs without constricting.',
    images: rot(RUNNING, 2),
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Graphite', hex: '#5A5A5A' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    rating: 4.4,
    reviewCount: 156,
    isNew: true,
    stock: 22,
  },
  {
    id: '8',
    slug: 'loft-loafer-smoke',
    name: 'Loft Loafer',
    brand: 'SOLE',
    category: 'formal',
    price: 260,
    description:
      'Slip-on refinement. A hand-sewn moccasin construction in supple calf leather, finished with a minimal penny bar. Effortless.',
    images: rot(FORMAL, 2),
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Smoke', hex: '#A1A1A1' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.6,
    reviewCount: 71,
    stock: 14,
  },
  {
    id: '9',
    slug: 'ridge-chelsea-black',
    name: 'Ridge Chelsea',
    brand: 'SOLE',
    category: 'boots',
    price: 325,
    description:
      'The Chelsea reimagined for the modern wardrobe. Structured calfskin shaft, elasticated gore in black-on-black, and a sleek block heel that adds height without drama.',
    images: rot(BOOTS, 2),
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Black', hex: '#0A0A0A' },
      { name: 'Tan', hex: '#B8860B' },
    ],
    rating: 4.8,
    reviewCount: 118,
    isBestseller: true,
    isNew: true,
    stock: 12,
  },
  {
    id: '10',
    slug: 'strand-sandal-white',
    name: 'Strand Sandal',
    brand: 'SOLE',
    category: 'sandals',
    price: 145,
    compareAtPrice: 170,
    description:
      'Architectural simplicity. Three straps, one buckle, zero compromise. The midsole doubles as a footbed — no hidden layers.',
    images: rot(SANDALS, 2),
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Ash', hex: '#A1A1A1' },
    ],
    rating: 4.3,
    reviewCount: 49,
    stock: 38,
  },
  {
    id: '11',
    slug: 'zero-sneaker-grey',
    name: 'Zero Sneaker',
    brand: 'SOLE',
    category: 'sneakers',
    price: 155,
    description:
      'A ground-up rethink of the training shoe. Single-layer textile upper, no toe cap, no branding beyond a tonal emboss — just footwear that disappears into your look.',
    images: rot(SNEAKER, 4),
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Grey', hex: '#6E6E6E' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.5,
    reviewCount: 203,
    isNew: true,
    stock: 56,
  },
  {
    id: '12',
    slug: 'vault-derby-cognac',
    name: 'Vault Derby',
    brand: 'SOLE',
    category: 'formal',
    price: 380,
    compareAtPrice: 420,
    description:
      'Open-lacing craftsmanship at its most intentional. Museum-calf uppers, a hand-welted construction, and a double leather sole. Made to last decades.',
    images: rot(FORMAL, 4),
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Cognac', hex: '#8B4513' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.9,
    reviewCount: 52,
    isBestseller: true,
    stock: 7,
  },
  {
    id: '13',
    slug: 'court-classic-white',
    name: 'Court Classic',
    brand: 'SOLE',
    category: 'sneakers',
    price: 165,
    description:
      'Court-ready minimalism. A clean canvas upper with no unnecessary detailing — just proportion, stitch placement, and a sole that never quits.',
    images: rot(SNEAKER, 1),
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Ash', hex: '#A1A1A1' },
    ],
    rating: 4.6,
    reviewCount: 178,
    isNew: true,
    stock: 42,
  },
  {
    id: '14',
    slug: 'alpine-boot-stone',
    name: 'Alpine Boot',
    brand: 'SOLE',
    category: 'boots',
    price: 355,
    compareAtPrice: 395,
    description:
      'Snow-tested, street-approved. A Thinsulate-lined shaft, waterproof suede upper, and a lug sole borrowed from mountaineering. Looks better the more you wear it.',
    images: rot(BOOTS, 4),
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: 'Stone', hex: '#9E9E8E' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.8,
    reviewCount: 94,
    isBestseller: true,
    stock: 16,
  },
  {
    id: '15',
    slug: 'fleet-runner-black',
    name: 'Fleet Runner',
    brand: 'SOLE',
    category: 'running',
    price: 195,
    description:
      'Lightweight without compromise. A single-piece knit upper wraps the foot while an EVA midsole delivers 40% more energy return than our previous generation.',
    images: rot(RUNNING, 4),
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Black', hex: '#0A0A0A' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    rating: 4.7,
    reviewCount: 211,
    isNew: true,
    isBestseller: true,
    stock: 29,
  },
  {
    id: '16',
    slug: 'arc-sandal-cognac',
    name: 'Arc Sandal',
    brand: 'SOLE',
    category: 'sandals',
    price: 135,
    description:
      'A contoured cork-latex footbed that takes the shape of your foot over time. Vegetable-tanned leather straps that age gracefully.',
    images: rot(SANDALS, 3),
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      { name: 'Cognac', hex: '#8B4513' },
      { name: 'Black', hex: '#0A0A0A' },
    ],
    rating: 4.4,
    reviewCount: 57,
    stock: 33,
  },
];

export function getProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((p) => p.isNew);
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestseller);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, limit);
}

export const ALL_SIZES = [39, 40, 41, 42, 43, 44, 45, 46];
export const MAX_PRICE = 450;
