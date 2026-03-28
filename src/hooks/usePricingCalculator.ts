'use client';
// ============================================================
// Nexo Pricing Engine — usePricingCalculator Custom Hook
// ============================================================

import { useState, useMemo, useCallback, useEffect } from 'react';
import type { CalculatorInputs, PriceBreakdown, ProductType, SavedConfig } from '@/lib/types';
import { DEFAULT_INPUTS, PRODUCT_TYPES } from '@/lib/constants';
import { calculatePriceBreakdown } from '@/utils/pricing';

export function usePricingCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>({ ...DEFAULT_INPUTS });
  const [customProducts, setCustomProducts] = useState<ProductType[]>([]);
  const [savedConfigs, setSavedConfigs] = useState<SavedConfig[]>([]);

  // Load custom products and configs from localStorage on mount
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('nexo-custom-products');
      if (savedProducts) setCustomProducts(JSON.parse(savedProducts));

      const savedConfs = localStorage.getItem('nexo-saved-configs');
      if (savedConfs) setSavedConfigs(JSON.parse(savedConfs));
    } catch (e) {
      console.error('Failed to load local storage data', e);
    }
  }, []);

  const allProducts = useMemo(() => {
    return [...PRODUCT_TYPES, ...customProducts];
  }, [customProducts]);

  const priceBreakdown: PriceBreakdown = useMemo(
    () => calculatePriceBreakdown(inputs),
    [inputs],
  );

  /** Update a single field and auto-fill defaults when product type changes */
  const updateField = useCallback(
    <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => {
      setInputs((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  // Use a second useEffect for auto-fill logic to avoid stale closures in updateField
  useEffect(() => {
    if (inputs.productType) {
      const product = allProducts.find((p) => p.name === inputs.productType);
      if (product) {
        setInputs((prev) => {
          // Only update if they differ to avoid loops
          if (
            prev.weightGrams === product.defaultWeight &&
            prev.printTimeMinutes === product.defaultPrintTime
          ) {
            return prev;
          }
          return {
            ...prev,
            weightGrams: product.defaultWeight,
            printTimeMinutes: product.defaultPrintTime,
          };
        });
      }
    }
  }, [inputs.productType, allProducts]);

  /** Reset all inputs to defaults */
  const resetInputs = useCallback(() => {
    setInputs({ ...DEFAULT_INPUTS });
  }, []);

  /** Add a new custom product type */
  const addCustomProduct = useCallback((product: ProductType) => {
    setCustomProducts((prev) => {
      const updated = [...prev, product];
      try {
        localStorage.setItem('nexo-custom-products', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save custom product', e);
      }
      return updated;
    });
    setInputs((prev) => ({
      ...prev,
      productType: product.name,
      weightGrams: product.defaultWeight,
      printTimeMinutes: product.defaultPrintTime,
    }));
  }, []);

  /** Configuration Management */
  const saveConfig = useCallback((name: string) => {
    setSavedConfigs((prev) => {
      const newConfig: SavedConfig = { id: Date.now().toString(), name, inputs };
      const updated = [newConfig, ...prev]; // newer first
      try {
        localStorage.setItem('nexo-saved-configs', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  }, [inputs]);

  const loadConfig = useCallback((id: string) => {
    const config = savedConfigs.find((c) => c.id === id);
    if (config) {
      setInputs(config.inputs);
    }
  }, [savedConfigs]);

  const deleteConfig = useCallback((id: string) => {
    setSavedConfigs((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      try {
        localStorage.setItem('nexo-saved-configs', JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  }, []);

  return {
    inputs,
    setInputs,
    updateField,
    resetInputs,
    priceBreakdown,
    finalPrice: priceBreakdown.finalPricePerUnit,
    totalPrice: priceBreakdown.totalPrice,
    profit: priceBreakdown.profitPerUnit,
    allProducts,
    addCustomProduct,
    savedConfigs,
    saveConfig,
    loadConfig,
    deleteConfig,
  };
}
