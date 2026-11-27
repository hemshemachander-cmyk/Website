import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Forest Linen Oversized Shirt',
    price: 38,
    oldPrice: 90,
    rating: 4.8,
    reviews: 124,
    popularity: 92,
    category: 'Men',
    image:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A breezy oversized linen shirt in earthy forest green. Pre-loved, freshly laundered, and ready for a second life. Pair it with chinos or wear it open over a tee.',
    story:
      'Rescued from a boutique clearance in Portland. Each purchase keeps one more garment out of the landfill.',
    condition: 'Excellent',
    material: '100% European Linen',
    badge: 'Trending',
  },
  {
    id: 'p2',
    name: 'Cream Wool Trench Coat',
    price: 72,
    oldPrice: 220,
    rating: 4.9,
    reviews: 89,
    popularity: 88,
    category: 'Women',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Timeless wool trench in a soft cream tone. Classic double-breasted cut with belt. A wardrobe staple with decades of life left.',
    story:
      'Vintage 1990s piece sourced from an estate collection in Brooklyn.',
    condition: 'Very Good',
    material: 'Wool / Cashmere blend',
    badge: 'Bestseller',
  },
  {
    id: 'p3',
    name: 'Vintage Leather Crossbody',
    price: 45,
    oldPrice: 130,
    rating: 4.7,
    reviews: 203,
    popularity: 95,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A beautifully aged leather crossbody bag with a rich patina. Compact, versatile, and built to last another decade.',
    story:
      'Hand-finished Italian leather, restored and conditioned by our artisans.',
    condition: 'Good',
    material: 'Full-grain leather',
    badge: 'Restored',
  },
  {
    id: 'p4',
    name: 'Upcycled Denim Patchwork Jacket',
    price: 58,
    oldPrice: 0,
    rating: 4.9,
    reviews: 67,
    popularity: 90,
    category: 'Upcycled',
    image:
      'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'One-of-one jacket crafted from salvaged denim offcuts. No two are alike. Bold, sustainable, and unmistakably yours.',
    story:
      'Made in our studio from 6 pairs of worn-out jeans saved from landfill.',
    condition: 'New (Upcycled)',
    material: 'Reclaimed denim',
    badge: 'One of a Kind',
  },
  {
    id: 'p5',
    name: 'Olive Chino Trousers',
    price: 32,
    oldPrice: 78,
    rating: 4.6,
    reviews: 145,
    popularity: 81,
    category: 'Men',
    image:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Slim olive chinos with a soft brushed cotton twill. Versatile enough for office or weekend.',
    story: 'Gently used, freshly pressed, ready to roll.',
    condition: 'Very Good',
    material: 'Cotton twill',
  },
  {
    id: 'p6',
    name: 'Beige Cashmere Knit Sweater',
    price: 54,
    oldPrice: 180,
    rating: 4.9,
    reviews: 78,
    popularity: 86,
    category: 'Women',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Buttery-soft cashmere in warm beige. Relaxed fit with a subtle ribbed texture. Pure coziness.',
    story: 'Pre-loved luxury, professionally cleaned.',
    condition: 'Excellent',
    material: '100% Mongolian Cashmere',
    badge: 'Luxury',
  },
  {
    id: 'p7',
    name: 'Brass Aviator Sunglasses',
    price: 28,
    oldPrice: 95,
    rating: 4.5,
    reviews: 311,
    popularity: 79,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Classic aviator frames with warm brass detail and polarized lenses. Timeless cool.',
    story: 'Vintage deadstock, never worn.',
    condition: 'New (Deadstock)',
    material: 'Brass / Polarized glass',
  },
  {
    id: 'p8',
    name: 'Upcycled Flannel Shacket',
    price: 42,
    oldPrice: 0,
    rating: 4.7,
    reviews: 54,
    popularity: 84,
    category: 'Upcycled',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A shirt-jacket hybrid reconstructed from two vintage flannels. Oversized, cozy, and utterly unique.',
    story: 'Cut and sewn locally from thrifted flannel shirts.',
    condition: 'New (Upcycled)',
    material: 'Reclaimed cotton flannel',
    badge: 'One of a Kind',
  },
  {
    id: 'p9',
    name: 'Charcoal Merino Wool Sweater',
    price: 36,
    oldPrice: 120,
    rating: 4.8,
    reviews: 96,
    popularity: 82,
    category: 'Men',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Fine-gauge merino in deep charcoal. Lightweight warmth that layers beautifully under a blazer.',
    story: 'A second-hand staple with zero pilling.',
    condition: 'Excellent',
    material: 'Merino wool',
  },
  {
    id: 'p10',
    name: 'Terracotta Pleated Midi Skirt',
    price: 34,
    oldPrice: 88,
    rating: 4.6,
    reviews: 71,
    popularity: 77,
    category: 'Women',
    image:
      'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Flowing pleated midi in warm terracotta. Move with ease and elegance from desk to dinner.',
    story: 'Thrifted and freshly steamed.',
    condition: 'Very Good',
    material: 'Polyester blend',
  },
  {
    id: 'p11',
    name: 'Woven Rattan Tote',
    price: 26,
    oldPrice: 65,
    rating: 4.4,
    reviews: 142,
    popularity: 74,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Hand-woven rattan tote with leather handles. The perfect summer companion.',
    story: 'Artisan-made, lightly used.',
    condition: 'Good',
    material: 'Rattan / Leather',
  },
  {
    id: 'p12',
    name: 'Upcycled Bandana Bandana Dress',
    price: 48,
    oldPrice: 0,
    rating: 4.9,
    reviews: 38,
    popularity: 89,
    category: 'Upcycled',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A playful dress pieced together from salvaged bandanas. Lightweight, summery, and unrepeatable.',
    story: 'Each panel tells a story — sewn from 12 thrifted bandanas.',
    condition: 'New (Upcycled)',
    material: 'Reclaimed cotton',
    badge: 'One of a Kind',
  },
];

export const categories = [
  { name: 'Men', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=600&q=80' },
  { name: 'Women', image: 'https://images.unsplash.com/photo-1581338834647-b0fb40704e21?auto=format&fit=crop&w=600&q=80' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=600&q=80' },
  { name: 'Upcycled', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80' },
] as const;
