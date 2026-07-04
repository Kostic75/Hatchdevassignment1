import './style.css';
import { PRODUCTS } from './data';
import { CartStore } from './cart';
import { filterAndSortProducts } from './filters';
import { renderSwatchRing, renderGrid, renderResultCount, renderDrawer, renderCartSummary } from './render';
import { showToast } from './toast';
import { formatPrice } from './format';
import type { SortMode, TextureFilter } from './types';

function required<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing required element: #${id}`);
  return el as unknown as T;
}

// ---------- Element refs ----------
const searchInput = required<HTMLInputElement>('searchInput');
const sortSelect = required<HTMLSelectElement>('sortSelect');
const swatchRow = required<HTMLDivElement>('swatchRow');
const productGrid = required<HTMLDivElement>('productGrid');
const resultCount = required<HTMLElement>('resultCount');

const cartOpenBtn = required<HTMLButtonElement>('cartOpenBtn');
const drawerCloseBtn = required<HTMLButtonElement>('drawerCloseBtn');
const overlay = required<HTMLDivElement>('overlay');
const drawer = required<HTMLDivElement>('cartDrawer');
const drawerItems = required<HTMLDivElement>('drawerItems');
const cartCountEl = required<HTMLElement>('cartCount');
const cartTotalEl = required<HTMLElement>('cartTotal');
const checkoutBtn = required<HTMLButtonElement>('checkoutBtn');
const toastEl = required<HTMLDivElement>('toast');

// ---------- State ----------
let activeTexture: TextureFilter = 'all';
let searchTerm = '';
let sortMode: SortMode = 'featured';
const cart = new CartStore();

// ---------- Render orchestration ----------
function renderShop(): void {
  const visible = filterAndSortProducts(PRODUCTS, { texture: activeTexture, search: searchTerm, sort: sortMode });
  renderResultCount(resultCount, visible.length);
  renderGrid(productGrid, visible, cart);
}

function renderCartUI(): void {
  renderCartSummary(cartCountEl, cartTotalEl, cart);
  renderDrawer(drawerItems, cart);
}

function renderAll(): void {
  renderShop();
  renderCartUI();
}

cart.subscribe(renderAll);

renderSwatchRing(swatchRow, activeTexture, (texture) => {
  activeTexture = texture;
  document
    .querySelectorAll<HTMLButtonElement>('.swatch-chip')
    .forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.texture === activeTexture ? 'true' : 'false'));
  renderShop();
});

// ---------- Product grid: add-to-cart via delegation ----------
productGrid.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const btn = target.closest<HTMLButtonElement>('[data-add]');
  if (!btn || !btn.dataset.add) return;
  const productId = btn.dataset.add;
  cart.add(productId);
  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) showToast(toastEl, `${product.name} added to your bag`);
});

// ---------- Cart drawer: qty / remove via delegation ----------
drawerItems.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const inc = target.closest<HTMLButtonElement>('[data-inc]');
  const dec = target.closest<HTMLButtonElement>('[data-dec]');
  const rem = target.closest<HTMLButtonElement>('[data-remove]');
  if (inc?.dataset.inc) cart.changeQty(inc.dataset.inc, 1);
  if (dec?.dataset.dec) cart.changeQty(dec.dataset.dec, -1);
  if (rem?.dataset.remove) cart.remove(rem.dataset.remove);
});

// ---------- Drawer open/close ----------
function openDrawer(): void {
  overlay.classList.add('open');
  drawer.classList.add('open');
}
function closeDrawer(): void {
  overlay.classList.remove('open');
  drawer.classList.remove('open');
}
cartOpenBtn.addEventListener('click', openDrawer);
drawerCloseBtn.addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

checkoutBtn.addEventListener('click', () => {
  if (cart.totalQty() === 0) {
    showToast(toastEl, 'Your bag is empty');
    return;
  }
  showToast(toastEl, `Checkout isn't wired up in this demo — total was ${formatPrice(cart.totalPrice())}`);
});

// ---------- Search & sort ----------
searchInput.addEventListener('input', (e) => {
  searchTerm = (e.target as HTMLInputElement).value;
  renderShop();
});
sortSelect.addEventListener('change', (e) => {
  sortMode = (e.target as HTMLSelectElement).value as SortMode;
  renderShop();
});

// ---------- Init ----------
renderAll();
