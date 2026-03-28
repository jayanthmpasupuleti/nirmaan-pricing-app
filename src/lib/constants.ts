// ============================================================
// Nexo Pricing Engine — Constants & Presets
// ============================================================

import type {
  Printer,
  ProductType,
  CustomizationOption,
  BulkTier,
  PrinterName,
} from './types';

// ── Printers ─────────────────────────────────────────────────
export const PRINTERS: Record<PrinterName, Printer> = {
  'A1 Mini': { name: 'A1 Mini', wearCost: 5 },
  'P1S': { name: 'P1S', wearCost: 10 },
};

// ── Product Types ────────────────────────────────────────────
export const PRODUCT_TYPES: ProductType[] = [
  { name: 'Name Keychain', defaultWeight: 20, defaultPrintTime: 30, marketPrice: 249 },
  { name: 'Number Plate Keychain', defaultWeight: 25, defaultPrintTime: 40, marketPrice: 349 },
  { name: 'Hotel Keychain', defaultWeight: 30, defaultPrintTime: 45, marketPrice: 499 },
  { name: 'Lithophane Lamp', defaultWeight: 120, defaultPrintTime: 180, marketPrice: 1500 },
  { name: 'Custom Part', defaultWeight: 50, defaultPrintTime: 60, marketPrice: 0 },
];

// ── Customization Levels ─────────────────────────────────────
export const CUSTOMIZATION_OPTIONS: CustomizationOption[] = [
  { level: 'None', cost: 0 },
  { level: 'Basic', cost: 50 },
  { level: 'Standard', cost: 100 },
  { level: 'Premium', cost: 200 },
];

// ── Bulk Discount Tiers ──────────────────────────────────────
export const BULK_TIERS: BulkTier[] = [
  { min: 1, max: 10, discountPercent: 0, label: '1–10 units (no discount)' },
  { min: 11, max: 50, discountPercent: 10, label: '11–50 units (10% off)' },
  { min: 51, max: 100, discountPercent: 25, label: '51–100 units (25% off)' },
  { min: 101, max: Infinity, discountPercent: 40, label: '100+ units (40% off)' },
];

// ── Fixed Costs ──────────────────────────────────────────────
export const TIME_COST_PER_HOUR = 40; // ₹
export const ELECTRICITY_COST_PER_PRINT = 3; // ₹
export const GST_RATE = 0.18; // 18%
export const DEFAULT_FILAMENT_COST_PER_KG = 1000; // ₹
export const MULTI_COLOR_SURCHARGE = 70; // ₹

// ── Size Surcharges ──────────────────────────────────────────
export const SIZE_THRESHOLDS = [
  { minWidth: 100, surcharge: 100 },
  { minWidth: 70, surcharge: 50 },
] as const;

// ── Default Inputs ───────────────────────────────────────────
export const DEFAULT_INPUTS = {
  printer: 'A1 Mini' as const,
  productType: 'Name Keychain' as const,
  filamentCostPerKg: DEFAULT_FILAMENT_COST_PER_KG,
  weightGrams: 20,
  printTimeMinutes: 30,
  customization: 'None' as const,
  widthMm: 50,
  multiColor: false,
  quantity: 1,
  marketPricingMode: false,
  gstEnabled: false,
  shippingCost: 0,
  profitMarginPercent: 0,
  extraEquipmentCost: 0,
};
