export type Texture = 'straight' | 'wavy' | 'curly' | 'kinky' | 'solid';

export type Category = 'Bundles' | 'Closures' | 'Frontals' | 'Wigs' | 'Extensions' | 'Care';

export interface Product {
  id: string;
  name: string;
  category: Category;
  texture: Texture;
  /** Hex color used to render the CSS-drawn thumbnail swatch */
  shade: string;
  price: number;
  meta: string;
}

export type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export type TextureFilter = Texture | 'all';

/** Cart is a map of product id -> quantity */
export type Cart = Record<string, number>;
