// /lib/types/pricing.ts
export interface PricingSummary {
  subtotal: number
  discount: number
  tax: number
  shipping: number
  total: number
  currency: string
}