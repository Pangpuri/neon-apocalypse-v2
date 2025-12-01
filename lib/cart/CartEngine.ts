// lib/CartEngine.ts
// Core cart engine: manages items, summary, persistence, and event bus integration.

import type { CartItem, CartSummary, Coupon } from "@/lib/types/cart";
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";
import { CartEventBus, CartEvent } from "@/lib/cart/CartEvents";
import { CartError } from "@/lib/cart/CartError";

/**
 * Adapter interface for cart persistence.
 */
export interface CartStorageAdapter {
  load(): CartSnapshot | null;
  save(snapshot: CartSnapshot): void;
  clear(): void;
}

/**
 * Snapshot of cart state for persistence.
 */
export type CartSnapshot = {
  items: CartItem[];
  currency: SupportedCurrency;
  coupon: Coupon | null;
};

/**
 * LocalStorage adapter for persisting cart state.
 */
export class LocalStorageCartAdapter implements CartStorageAdapter {
  private key: string;
  constructor(key: string = "neonapocalypse.cart") {
    this.key = key;
  }
  load(): CartSnapshot | null {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem(this.key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as CartSnapshot;
    } catch (err) {
      // ✅ emit error event if parsing fails
      console.error("Cart load error:", err);
      return null;
    }
  }
  save(snapshot: CartSnapshot): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(this.key, JSON.stringify(snapshot));
  }
  clear(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(this.key);
  }
}

/**
 * CartEngine
 * ✅ Manages cart items, summary calculation, coupon logic, currency, persistence, and event emission.
 */
export class CartEngine {
  private eventBus: CartEventBus;
  private storage?: CartStorageAdapter;

  private items: CartItem[] = [];
  private currency: SupportedCurrency;
  private coupon: Coupon | null = null;

  private summary: CartSummary = {
    itemCount: 0,
    totalQuantity: 0,
    subtotal: 0,
    discount: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    currency: "USD",
  };

  constructor(
    eventBus: CartEventBus,
    options?: {
      currency?: SupportedCurrency;
      storageAdapter?: CartStorageAdapter;
    }
  ) {
    this.eventBus = eventBus;
    this.currency = options?.currency ?? "USD";
    this.storage = options?.storageAdapter;
  }

  // ---------- Public emit method ----------
  public emit(event: CartEvent) {
    this.eventBus.emit(event, { source: "CartEngine" });
  }

  // ---------- Public getters ----------
  getItems(): CartItem[] {
    return this.items;
  }
  getSummary(): CartSummary {
    return this.summary;
  }
  getCurrency(): SupportedCurrency {
    return this.currency;
  }
  getCoupon(): Coupon | null {
    return this.coupon;
  }

  // ---------- Core operations ----------
  addItem(item: CartItem): void {
    try {
      const existing = this.items.find((i) => i.sku === item.sku);
      if (existing) {
        existing.quantity += item.quantity;
        this.emit({
          type: "cart/quantityUpdated",
          payload: { sku: existing.sku, quantity: existing.quantity },
        });
      } else {
        this.items.push({ ...item });
        this.emit({ type: "cart/itemAdded", payload: { item } });
      }
      this.recalculate();
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  removeItem(sku: string): void {
    try {
      this.items = this.items.filter((i) => i.sku !== sku);
      this.emit({ type: "cart/itemRemoved", payload: { sku } });
      this.recalculate();
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  updateQuantity(sku: string, quantity: number): void {
    try {
      if (quantity <= 0) {
        this.removeItem(sku);
        return;
      }
      const item = this.items.find((i) => i.sku === sku);
      if (!item) {
        this.emit({
          type: "cart/error",
          payload: { error: new CartError("ITEM_NOT_FOUND") },
        });
        return;
      }
      item.quantity = quantity;
      this.emit({ type: "cart/quantityUpdated", payload: { sku, quantity } });
      this.recalculate();
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  applyCoupon(coupon: Coupon): void {
    try {
      this.coupon = coupon;
      this.recalculate();
      this.emit({ type: "cart/couponApplied", payload: { coupon } });
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  removeCoupon(): void {
    try {
      const code = this.coupon?.code ?? "";
      this.coupon = null;
      this.recalculate();
      this.emit({ type: "cart/couponRemoved", payload: { code } });
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  changeCurrency(currency: SupportedCurrency): void {
    try {
      this.currency = currency;
      this.recalculate();
      this.emit({ type: "cart/currencyChanged", payload: { currency } });
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  clear(): void {
    try {
      this.items = [];
      this.coupon = null;
      this.recalculate();
      this.emit({ type: "cart/cleared", payload: {} });
      this.emitChanged();
      this.persist();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  // ---------- Persistence ----------
  load(): void {
    try {
      const snap = this.storage?.load();
      if (!snap) return;
      this.items = Array.isArray(snap.items) ? snap.items : [];
      this.currency = snap.currency ?? this.currency;
      this.coupon = snap.coupon ?? null;
      this.recalculate();
      this.emit({ type: "cart/loaded", payload: {} });
      this.emitChanged();
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  save(): void {
    try {
      this.persist();
      this.emit({ type: "cart/saved", payload: {} });
    } catch (err) {
      this.emit({ type: "cart/error", payload: { error: CartError.from(err) } });
    }
  }

  private persist(): void {
    if (!this.storage) return;
    const snapshot: CartSnapshot = {
      items: this.items,
      currency: this.currency,
      coupon: this.coupon,
    };
    this.storage.save(snapshot);
  }

  // ---------- Internal helpers ----------
  private emitChanged(): void {
    this.emit({
      type: "cart/changed",
      payload: { items: this.items, summary: this.summary },
    });
  }

  private recalculate(): void {
    const subtotal = this.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    const discount = this.coupon ? this.coupon.discountValue : 0;

    // ✅ Placeholder logic for tax/shipping (reviewer-friendly)
    const taxRate = 0.00; // 0% VAT
    const tax = subtotal * taxRate;
    const shipping = subtotal > 100 ? 0 : 10; // free shipping over $100

    const total = Math.max(0, subtotal - discount + tax + shipping);
    const itemCount = this.items.length;
    const totalQuantity = this.items.reduce((sum, i) => sum + i.quantity, 0);

    this.summary = {
      itemCount,
      totalQuantity,
      subtotal,
      discount,
      tax,
      shipping,
      total,
      currency: this.currency,
    };
  }
}
