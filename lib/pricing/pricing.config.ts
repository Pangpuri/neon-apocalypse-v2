// lib/pricing/pricing.config.ts
// Global pricing configuration for Neon Apocalypse storefront.
// Supports multiple currencies, tax rates, shipping rules, and rounding precision.
// Customers can adjust values to fit their region or business model.

export const PRICING_CONFIG = {
  // ✅ Default currency (used if none specified)
  DEFAULT_CURRENCY: "USD",

  // ✅ Max quantity allowed per item
  MAX_QUANTITY: 99,

  // ✅ Rounding precision (number of decimal places)
  ROUNDING: 2,

  // ✅ Tax rates by currency (approximate global averages)
  // Customers should adjust to match their local VAT/GST rules.
  TAX_RATE: 0.07, // fallback default (7%)
  TAX_RATE_BY_CURRENCY: {
    USD: 0.07, // United States ~7%
    EUR: 0.20, // European Union VAT ~20%
    GBP: 0.20, // United Kingdom VAT ~20%
    JPY: 0.10, // Japan consumption tax ~10%
    THB: 0.07, // Thailand VAT ~7%
    AUD: 0.10, // Australia GST ~10%
    CAD: 0.05, // Canada GST ~5%
  },

  // ✅ Shipping rules (multi-currency safe)
  SHIPPING_RULES: {
    // Free shipping threshold per currency
    FREE_SHIPPING_THRESHOLD: {
      USD: 100,
      EUR: 100,
      GBP: 80,
      JPY: 10000,
      THB: 3000,
      AUD: 150,
      CAD: 120,
    },
    // Default shipping cost per currency
    DEFAULT_COST: {
      USD: 10,
      EUR: 12,
      GBP: 10,
      JPY: 800,
      THB: 150,
      AUD: 15,
      CAD: 12,
    },
  },
};