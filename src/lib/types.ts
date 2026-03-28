// ============================================================
// Nexo Pricing Engine — Type Definitions
// ============================================================

export type PrinterName = 'A1 Mini' | 'P1S';

export interface Printer {
  name: PrinterName;
  wearCost: number; // ₹ per print
}

export type ProductTypeName = string;

export interface ProductType {
  name: ProductTypeName;
  defaultWeight: number; // grams
  defaultPrintTime: number; // minutes
  marketPrice: number; // ₹ market override price
}

export type CustomizationLevel = 'None' | 'Basic' | 'Standard' | 'Premium';

export interface CustomizationOption {
  level: CustomizationLevel;
  cost: number; // ₹
}

export interface BulkTier {
  min: number;
  max: number; // Infinity for 100+
  discountPercent: number;
  label: string;
}

export interface CalculatorInputs {
  printer: PrinterName;
  productType: ProductTypeName;
  filamentCostPerKg: number;
  weightGrams: number;
  printTimeMinutes: number;
  customization: CustomizationLevel;
  widthMm: number;
  multiColor: boolean;
  quantity: number;
  marketPricingMode: boolean;
  gstEnabled: boolean;
  shippingCost: number;
  profitMarginPercent: number;
  extraEquipmentCost: number;
}

export interface PriceBreakdown {
  materialCost: number;
  timeCost: number;
  machineWear: number;
  electricityCost: number;
  extraEquipmentCost: number;
  customizationCost: number;
  sizeCost: number;
  colorCost: number;
  baseCost: number;
  subtotalPerUnit: number;
  gstAmount: number;
  shippingCost: number;
  finalPricePerUnit: number;
  totalPrice: number;
  profitPerUnit: number;
  totalProfit: number;
  discountPercent: number;
  breakEvenUnits: number;
  isMarketPriceOverride: boolean;
  marketPrice: number;
}

export interface SavedQuote {
  id?: string;
  product_type: string;
  parameters_json: string;
  price: number;
  profit: number;
  created_at?: string;
}

export interface SavedConfig {
  id: string;
  name: string;
  inputs: CalculatorInputs;
}
