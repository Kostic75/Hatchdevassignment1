import type { Product, SortMode, TextureFilter } from './types';

export interface FilterOptions {
  texture: TextureFilter;
  search: string;
  sort: SortMode;
}

export function filterAndSortProducts(products: Product[], options: FilterOptions): Product[] {
  const query = options.search.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchesTexture = options.texture === 'all' || p.texture === options.texture;
    const matchesSearch = p.name.toLowerCase().includes(query);
    return matchesTexture && matchesSearch;
  });

  const sorted = [...filtered];
  switch (options.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      break; // keep original catalog order
  }

  return sorted;
}
