// ============================================================
// Nexo Pricing Engine — Pure Pricing Utility Functions
// ============================================================

import {
  PRINTERS,
  TIME_COST_PER_HOUR,
  ELECTRICITY_COST_PER_PRINT,
  CUSTOMIZATION_OPTIONS,
  BULK_TIERS,
  SIZE_THRESHOLDS,
  MULTI_COLOR_SURCHARGE,
  GST_RATE,
  PRODUCT_TYPES,
} from '@/lib/constants';
import type { CalculatorInputs, PriceBreakdown } from '@/lib/types';

/** Material cost = (filament ₹/kg ÷ 1000) × weight in grams */
export function calculateMaterialCost(
  filamentCostPerKg: number,
  weightGrams: number,
): number {
  return (filamentCostPerKg / 1000) * weightGrams;
}

/** Time cost = (minutes ÷ 60) × hourly rate */
export function calculateTimeCost(printTimeMinutes: number): number {
  return (printTimeMinutes / 60) * TIME_COST_PER_HOUR;
}

/** Discount factor from bulk tiers */
export function getDiscountFactor(quantity: number): { factor: number; percent: number } {
  const tier = BULK_TIERS.find((t) => quantity >= t.min && quantity <= t.max);
  const percent = tier?.discountPercent ?? 0;
  return { factor: 1 - percent / 100, percent };
}

/** Size surcharge based on width */
export function getSizeSurcharge(widthMm: number): number {
  for (const threshold of SIZE_THRESHOLDS) {
    if (widthMm > threshold.minWidth) return threshold.surcharge;
  }
  return 0;
}

/** GST amount */
export function calculateGST(amount: number): number {
  return amount * GST_RATE;
}

/** Full price breakdown calculation */
export function calculatePriceBreakdown(inputs: CalculatorInputs): PriceBreakdown {
  const materialCost = calculateMaterialCost(inputs.filamentCostPerKg, inputs.weightGrams);
  const timeCost = calculateTimeCost(inputs.printTimeMinutes);
  const machineWear = PRINTERS[inputs.printer].wearCost;
  const electricityCost = ELECTRICITY_COST_PER_PRINT;
  const extraEquipmentCost = inputs.extraEquipmentCost || 0;

  const customizationCost =
    CUSTOMIZATION_OPTIONS.find((c) => c.level === inputs.customization)?.cost ?? 0;
  const sizeCost = getSizeSurcharge(inputs.widthMm);
  const colorCost = inputs.multiColor ? MULTI_COLOR_SURCHARGE : 0;

  // Base cost (production)
  const baseCost = materialCost + timeCost + machineWear + electricityCost + extraEquipmentCost;

  // Subtotal per unit before tax & shipping
  let subtotalPerUnit = baseCost + customizationCost + sizeCost + colorCost;

  // Market pricing override
  const product = PRODUCT_TYPES.find((p) => p.name === inputs.productType);
  const marketPrice = product?.marketPrice ?? 0;
  const isMarketPriceOverride = inputs.marketPricingMode && marketPrice > 0;

  if (isMarketPriceOverride) {
    subtotalPerUnit = marketPrice;
  }

  // Profit margin slider adjustment
  if (inputs.profitMarginPercent > 0 && !isMarketPriceOverride) {
    subtotalPerUnit = subtotalPerUnit * (1 + inputs.profitMarginPercent / 100);
  }

  // GST
  const gstAmount = inputs.gstEnabled ? calculateGST(subtotalPerUnit) : 0;

  // Shipping
  const shippingCost = inputs.shippingCost;

  // Final price per unit
  const finalPricePerUnit = subtotalPerUnit + gstAmount + shippingCost;

  // Bulk discount
  const { factor: discountFactor, percent: discountPercent } = getDiscountFactor(inputs.quantity);
  const discountedPricePerUnit = finalPricePerUnit * discountFactor;
  const totalPrice = discountedPricePerUnit * inputs.quantity;

  // Profit
  const profitPerUnit = discountedPricePerUnit - baseCost;
  const totalProfit = profitPerUnit * inputs.quantity;

  // Break-even: units needed to cover base cost (simplified: fixed investment = 0, so break-even = 1 if profit > 0)
  const breakEvenUnits = profitPerUnit > 0 ? Math.ceil(baseCost / profitPerUnit) : 0;

  return {
    materialCost: round(materialCost),
    timeCost: round(timeCost),
    machineWear,
    electricityCost,
    extraEquipmentCost,
    customizationCost,
    sizeCost,
    colorCost,
    baseCost: round(baseCost),
    subtotalPerUnit: round(subtotalPerUnit),
    gstAmount: round(gstAmount),
    shippingCost: round(shippingCost),
    finalPricePerUnit: round(discountedPricePerUnit),
    totalPrice: round(totalPrice),
    profitPerUnit: round(profitPerUnit),
    totalProfit: round(totalProfit),
    discountPercent,
    breakEvenUnits,
    isMarketPriceOverride,
    marketPrice,
  };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
