import type { Product, Texture, TextureFilter } from './types';
import { TEXTURES } from './data';
import { formatPrice, shadeAlt } from './format';
import type { CartStore } from './cart';

/** Representative two-tone shades used to render each texture-filter chip in the hero swatch ring. */
const REP_SHADES: Record<TextureFilter, [string, string]> = {
  all: ['#B8863B', '#3a2a1c'],
  straight: ['#1c1512', '#3a2a1c'],
  wavy: ['#7a5230', '#5a3d20'],
  curly: ['#241712', '#3a2418'],
  kinky: ['#1a1210', '#332218'],
  solid: ['#B8863B', '#8a5a2b'],
};

export function renderSwatchRing(
  container: HTMLElement,
  activeTexture: TextureFilter,
  onSelect: (texture: TextureFilter) => void,
): void {
  container.innerHTML = '';
  TEXTURES.forEach((t) => {
    const btn = document.createElement('button');
    btn.className = 'swatch-chip';
    btn.setAttribute('aria-pressed', t.key === activeTexture ? 'true' : 'false');
    btn.dataset.texture = t.key;

    const patternClass = t.key === 'all' ? 'tex-curly' : `tex-${t.key}`;
    const [c1, c2] = REP_SHADES[t.key];
    btn.innerHTML = `<span class="swatch-disc ${patternClass}" style="--c1:${c1};--c2:${c2}"></span><span class="name">${t.label}</span>`;

    btn.addEventListener('click', () => onSelect(t.key));
    container.appendChild(btn);
  });
}

function productCardHTML(p: Product, inCart: boolean): string {
  const patternClass = `tex-${p.texture}`;
  return `
    <article class="card" data-id="${p.id}">
      <div class="card-thumb ${patternClass}" style="--c1:${p.shade};--c2:${shadeAlt(p.shade)}">
        <span class="badge">${p.category}</span>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <h3 class="card-name">${p.name}</h3>
        <span class="card-meta">${p.meta}</span>
        <div class="card-bottom">
          <span class="card-price price">${formatPrice(p.price)}</span>
          <button class="add-btn ${inCart ? 'added' : ''}" data-add="${p.id}">${inCart ? 'Added ✓' : 'Add to Bag'}</button>
        </div>
      </div>
    </article>`;
}

export function renderGrid(container: HTMLElement, products: Product[], cart: CartStore): void {
  if (products.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>Nothing matches that search</h3><p>Try a different name or clear the texture filter.</p></div>`;
    return;
  }
  container.innerHTML = products.map((p) => productCardHTML(p, cart.getQty(p.id) > 0)).join('');
}

export function renderResultCount(el: HTMLElement, count: number): void {
  el.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
}

function cartLineHTML(p: Product, qty: number): string {
  const patternClass = `tex-${p.texture}`;
  return `
    <div class="cart-line" data-id="${p.id}">
      <div class="cart-line-thumb ${patternClass}" style="--c1:${p.shade};--c2:${shadeAlt(p.shade)}"></div>
      <div class="cart-line-body">
        <div class="cart-line-top">
          <span class="cart-line-name">${p.name}</span>
          <button class="cart-line-remove" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button>
        </div>
        <div class="qty-row">
          <button class="qty-btn" data-dec="${p.id}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" data-inc="${p.id}" aria-label="Increase quantity">+</button>
          <span class="cart-line-price">${formatPrice(p.price * qty)}</span>
        </div>
      </div>
    </div>`;
}

export function renderDrawer(container: HTMLElement, cart: CartStore): void {
  const entries = cart.getEntries();
  if (entries.length === 0) {
    container.innerHTML = `<div class="drawer-empty"><h3>Your bag is empty</h3><p>Add a bundle, wig, or a little hair care.</p></div>`;
    return;
  }
  container.innerHTML = entries.map(({ product, qty }) => cartLineHTML(product, qty)).join('');
}

export function renderCartSummary(countEl: HTMLElement, totalEl: HTMLElement, cart: CartStore): void {
  countEl.textContent = String(cart.totalQty());
  totalEl.textContent = formatPrice(cart.totalPrice());
}

// Re-export so main.ts only needs one import line for the texture type where useful.
export type { Texture };
