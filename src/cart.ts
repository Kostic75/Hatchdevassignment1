import type { Cart, Product } from './types';
import { PRODUCTS } from './data';

const STORAGE_KEY = 'tresshouse_cart';

type Listener = () => void;

/**
 * Encapsulates cart state, localStorage persistence, and all cart math
 * (adding, removing, quantities, totals). Emits to subscribers on every change.
 */
export class CartStore {
  private cart: Cart = {};
  private listeners: Listener[] = [];

  constructor() {
    this.cart = this.load();
  }

  private load(): Cart {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as unknown) : {};
      if (parsed && typeof parsed === 'object') return parsed as Cart;
    } catch {
      /* ignore corrupt storage */
    }
    return {};
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cart));
    } catch {
      /* storage may be unavailable (e.g. private browsing) — fail silently */
    }
  }

  private emit(): void {
    this.save();
    this.listeners.forEach((fn) => fn());
  }

  subscribe(fn: Listener): void {
    this.listeners.push(fn);
  }

  getQty(productId: string): number {
    return this.cart[productId] ?? 0;
  }

  getEntries(): { product: Product; qty: number }[] {
    return Object.entries(this.cart)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter((entry): entry is { product: Product; qty: number } => entry !== null);
  }

  totalQty(): number {
    return Object.values(this.cart).reduce((sum, q) => sum + q, 0);
  }

  totalPrice(): number {
    return this.getEntries().reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  }

  add(productId: string): void {
    this.cart[productId] = (this.cart[productId] ?? 0) + 1;
    this.emit();
  }

  changeQty(productId: string, delta: number): void {
    if (!this.cart[productId]) return;
    const next = this.cart[productId] + delta;
    if (next <= 0) {
      delete this.cart[productId];
    } else {
      this.cart[productId] = next;
    }
    this.emit();
  }

  remove(productId: string): void {
    delete this.cart[productId];
    this.emit();
  }
}
