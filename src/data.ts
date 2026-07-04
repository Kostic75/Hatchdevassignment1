import type { Product } from './types';

// shade = hex used to render the CSS swatch thumbnail; texture drives the pattern class
export const PRODUCTS: Product[] = [
  { id: 'p01', name: 'Brazilian Straight Bundle 20"', category: 'Bundles', texture: 'straight', shade: '#1c1512', price: 45000, meta: '100g · Single Donor' },
  { id: 'p02', name: 'Peruvian Body Wave Bundle 22"', category: 'Bundles', texture: 'wavy', shade: '#2a1c15', price: 52000, meta: '100g · Double Weft' },
  { id: 'p03', name: 'Malaysian Deep Curly Bundle 18"', category: 'Bundles', texture: 'curly', shade: '#241712', price: 48000, meta: '100g · Virgin Hair' },
  { id: 'p04', name: 'Kinky Straight Closure 4x4', category: 'Closures', texture: 'kinky', shade: '#1c1512', price: 35000, meta: '4x4 · Free Part' },
  { id: 'p05', name: 'HD Lace Frontal 13x4', category: 'Frontals', texture: 'straight', shade: '#20140f', price: 68000, meta: '13x4 · Pre-Plucked' },
  { id: 'p06', name: 'Honey Blonde 613 Bundle 24"', category: 'Bundles', texture: 'wavy', shade: '#c98a3f', price: 60000, meta: '100g · Bleached Blonde' },
  { id: 'p07', name: 'Burgundy Wine Wig 26"', category: 'Wigs', texture: 'straight', shade: '#6b1f33', price: 85000, meta: 'Full Lace · Colored' },
  { id: 'p08', name: 'Jet Black Bob Wig 12"', category: 'Wigs', texture: 'straight', shade: '#141010', price: 55000, meta: 'Lace Front · Bob Cut' },
  { id: 'p09', name: 'Ombre Balayage Wig 20"', category: 'Wigs', texture: 'wavy', shade: '#7a5230', price: 92000, meta: 'Lace Front · Balayage' },
  { id: 'p10', name: 'Curly Ponytail Extension 22"', category: 'Extensions', texture: 'curly', shade: '#231712', price: 30000, meta: 'Drawstring · Clip-in' },
  { id: 'p11', name: 'Kinky Coily Clip-ins (Set of 7)', category: 'Extensions', texture: 'kinky', shade: '#1a1210', price: 38000, meta: '120g Set · Clip-in' },
  { id: 'p12', name: 'Edge Control Gel', category: 'Care', texture: 'solid', shade: '#b8863b', price: 3500, meta: 'Strong Hold · 100ml' },
  { id: 'p13', name: 'Argan Hair Oil Serum', category: 'Care', texture: 'solid', shade: '#8a5a2b', price: 4800, meta: 'Shine & Repair · 60ml' },
  { id: 'p14', name: 'Satin Wig Cap (Pack of 3)', category: 'Care', texture: 'solid', shade: '#7a2036', price: 2000, meta: 'Adjustable · Breathable' },
  { id: 'p15', name: 'Wig Stand & Brush Set', category: 'Care', texture: 'solid', shade: '#d8c4ac', price: 6500, meta: 'Wood Stand + Loop Brush' },
];

export const TEXTURES: { key: Product['texture'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'straight', label: 'Straight' },
  { key: 'wavy', label: 'Wavy' },
  { key: 'curly', label: 'Curly' },
  { key: 'kinky', label: 'Kinky' },
];
