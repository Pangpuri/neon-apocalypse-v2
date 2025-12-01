// lib/types/cart.ts
import type { SupportedCurrency } from "@/lib/pricing/PriceCalculator";

export interface CartItem {
  id: string;
  sku: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
  variantKey?: string;
}

export interface CartSummary {
  itemCount: number;
  totalQuantity: number;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  currency: SupportedCurrency;
}

export type AddableItem = Omit<CartItem, "quantity" | "sku"> & {
  variantKey?: string;
};

export type Coupon = {
  code: string;
  discountValue: number;
  description?: string;
};