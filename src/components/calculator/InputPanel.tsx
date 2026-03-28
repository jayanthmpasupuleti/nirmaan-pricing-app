'use client';

import React, { useState } from 'react';
import type { CalculatorInputs, ProductType, SavedConfig } from '@/lib/types';
import { PRINTERS, CUSTOMIZATION_OPTIONS, BULK_TIERS } from '@/lib/constants';

interface Props {
  inputs: CalculatorInputs;
  updateField: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
  allProducts: ProductType[];
  addCustomProduct: (product: ProductType) => void;
  savedConfigs: SavedConfig[];
  saveConfig: (name: string) => void;
  loadConfig: (id: string) => void;
  deleteConfig: (id: string) => void;
}

export default function InputPanel({
  inputs, updateField, allProducts, addCustomProduct,
  savedConfigs, saveConfig, loadConfig, deleteConfig
}: Props) {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    defaultWeight: 20,
    defaultPrintTime: 30,
    marketPrice: 0,
  });

  const [configName, setConfigName] = useState('');

  const handleCreateProduct = () => {
    if (!newProduct.name.trim()) return;
    addCustomProduct({
      name: newProduct.name.trim(),
      defaultWeight: newProduct.defaultWeight,
      defaultPrintTime: newProduct.defaultPrintTime,
      marketPrice: newProduct.marketPrice,
    });
    setIsAddingProduct(false);
    setNewProduct({ name: '', defaultWeight: 20, defaultPrintTime: 30, marketPrice: 0 });
  };

  return (
    <div className="space-y-5">
      {/* ── Header ─────────────────────────────────────── */}
      <div>
        <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Configuration
        </h2>
        <p className="text-xs text-white/40 mt-0.5">Adjust parameters to calculate pricing</p>
      </div>

      {/* ── Saved Configurations ───────────────────────── */}
      <fieldset className="card-field bg-indigo-500/5 border-indigo-500/10 mb-5">
        <legend className="field-legend text-indigo-300">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Saved Presets
        </legend>
        
        <div className="space-y-3">
          {/* Save New */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Preset Name (e.g. My Custom Vase)"
              value={configName}
              onChange={(e) => setConfigName(e.target.value)}
              className="input-field py-2"
            />
            <button
              onClick={() => {
                if (!configName.trim()) return;
                saveConfig(configName.trim());
                setConfigName('');
              }}
              disabled={!configName.trim()}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              Save
            </button>
          </div>

          {/* Load Existing */}
          {savedConfigs.length > 0 && (
            <div className="flex gap-2 items-center">
              <select
                className="input-select py-1.5 text-sm"
                onChange={(e) => {
                  if (e.target.value) {
                    loadConfig(e.target.value);
                    e.target.value = '';
                  }
                }}
                defaultValue=""
              >
                <option value="" disabled>Load a saved preset...</option>
                {savedConfigs.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <button
                onClick={(e) => {
                  const select = (e.currentTarget.previousElementSibling) as HTMLSelectElement;
                  if (select && select.value) {
                    deleteConfig(select.value);
                    select.value = '';
                  }
                }}
                className="text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 px-3 py-2 rounded-lg transition-colors"
                title="Delete Selected Preset"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </fieldset>

      {/* ── 1. Printer Selection ────────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2z" />
          </svg>
          Printer
        </legend>
        <div className="flex gap-2">
          {Object.values(PRINTERS).map((p) => (
            <button
              key={p.name}
              onClick={() => updateField('printer', p.name)}
              className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 border ${
                inputs.printer === p.name
                  ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-300 shadow-lg shadow-indigo-500/10'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              <span className="block">{p.name}</span>
              <span className="block text-[10px] opacity-60 mt-0.5">₹{p.wearCost}/print wear</span>
            </button>
          ))}
        </div>
      </fieldset>

      {/* ── 2. Product Type ─────────────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend flex justify-between w-full pr-2">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Product Type
          </div>
          {!isAddingProduct && (
            <button
              onClick={() => setIsAddingProduct(true)}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-500/10 hover:bg-indigo-500/20 px-2 py-0.5 rounded"
            >
              + Add Custom
            </button>
          )}
        </legend>

        {isAddingProduct ? (
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 space-y-3 mt-2 animate-fade-in-up">
            <div>
              <label className="input-label">Product Name</label>
              <input
                type="text"
                value={newProduct.name}
                onChange={(e) => setNewProduct(p => ({ ...p, name: e.target.value }))}
                className="input-field py-1.5"
                placeholder="e.g. Vase"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="input-label">Weight (g)</label>
                <input
                  type="number"
                  value={newProduct.defaultWeight}
                  onChange={(e) => setNewProduct(p => ({ ...p, defaultWeight: Number(e.target.value) }))}
                  className="input-field py-1.5"
                />
              </div>
              <div>
                <label className="input-label">Time (min)</label>
                <input
                  type="number"
                  value={newProduct.defaultPrintTime}
                  onChange={(e) => setNewProduct(p => ({ ...p, defaultPrintTime: Number(e.target.value) }))}
                  className="input-field py-1.5"
                />
              </div>
            </div>
            <div>
              <label className="input-label">Market Price Override (0 to disable)</label>
              <input
                type="number"
                value={newProduct.marketPrice}
                onChange={(e) => setNewProduct(p => ({ ...p, marketPrice: Number(e.target.value) }))}
                className="input-field py-1.5"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleCreateProduct}
                disabled={!newProduct.name.trim()}
                className="flex-1 bg-indigo-500 text-white text-xs py-2 rounded-lg font-medium hover:bg-indigo-600 disabled:opacity-50 transition-colors"
              >
                Save & Select
              </button>
              <button
                onClick={() => setIsAddingProduct(false)}
                className="flex-1 bg-white/10 text-white/80 text-xs py-2 rounded-lg font-medium hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <select
            id="product-type-select"
            value={inputs.productType}
            onChange={(e) => updateField('productType', e.target.value)}
            className="input-select"
          >
            {allProducts.map((pt) => (
              <option key={pt.name} value={pt.name}>{pt.name}</option>
            ))}
          </select>
        )}
      </fieldset>

      {/* ── 3. Material Settings ────────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          Material
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="input-label">Filament Cost (₹/kg)</label>
            <input
              id="filament-cost-input"
              type="number"
              min={0}
              value={inputs.filamentCostPerKg}
              onChange={(e) => updateField('filamentCostPerKg', Number(e.target.value))}
              className="input-field"
            />
          </div>
          <div>
            <label className="input-label">Weight (g)</label>
            <input
              id="weight-input"
              type="number"
              min={0}
              value={inputs.weightGrams}
              onChange={(e) => updateField('weightGrams', Number(e.target.value))}
              className="input-field"
            />
          </div>
        </div>
      </fieldset>

      {/* ── 4. Print Time ──────────────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Print Time
        </legend>
        <div className="flex items-center gap-3">
          <input
            id="print-time-input"
            type="number"
            min={0}
            value={inputs.printTimeMinutes}
            onChange={(e) => updateField('printTimeMinutes', Number(e.target.value))}
            className="input-field flex-1"
          />
          <span className="text-xs text-white/40 whitespace-nowrap">minutes</span>
        </div>
        <p className="text-[10px] text-white/30 mt-1">
          Time cost: ₹40/hour → ₹{((inputs.printTimeMinutes / 60) * 40).toFixed(2)}
        </p>
      </fieldset>

      {/* ── 5. Extra Equipment Cost ────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Extra Equipment
        </legend>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">₹</span>
          <input
            id="extra-equipment-input"
            type="number"
            min={0}
            value={inputs.extraEquipmentCost}
            onChange={(e) => updateField('extraEquipmentCost', Number(e.target.value))}
            className="input-field !pl-7"
          />
        </div>
        <p className="text-[10px] text-white/30 mt-1">Cost for LEDs, wires, embedded hardware, etc.</p>
      </fieldset>

      {/* ── 7. Customization Level ─────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Customization
        </legend>
        <div className="grid grid-cols-4 gap-2">
          {CUSTOMIZATION_OPTIONS.map((opt) => (
            <button
              key={opt.level}
              onClick={() => updateField('customization', opt.level)}
              className={`py-2 px-1 rounded-lg text-xs font-medium transition-all duration-200 border ${
                inputs.customization === opt.level
                  ? 'bg-violet-500/20 border-violet-400/50 text-violet-300'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              {opt.level}
              <span className="block text-[10px] opacity-60 mt-0.5">₹{opt.cost}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {/* ── 8. Width / Size Multiplier ─────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
          Width (mm)
        </legend>
        <input
          id="width-input"
          type="number"
          min={0}
          value={inputs.widthMm}
          onChange={(e) => updateField('widthMm', Number(e.target.value))}
          className="input-field"
        />
        <p className="text-[10px] text-white/30 mt-1">
          {inputs.widthMm > 100 ? '🔺 +₹100 surcharge' : inputs.widthMm > 70 ? '🔺 +₹50 surcharge' : '✓ No surcharge'}
        </p>
      </fieldset>

      {/* ── 9. Multi-Color Toggle ──────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
          Multi-Color Print
        </legend>
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/50">Add multi-color (+₹70)</span>
          <button
            id="multi-color-toggle"
            onClick={() => updateField('multiColor', !inputs.multiColor)}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              inputs.multiColor
                ? 'bg-gradient-to-r from-pink-500 to-orange-400'
                : 'bg-white/10'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                inputs.multiColor ? 'translate-x-6' : ''
              }`}
            />
          </button>
        </div>
      </fieldset>

      {/* ── 10. Bulk Quantity ───────────────────────────── */}
      <fieldset className="card-field">
        <legend className="field-legend">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
          </svg>
          Quantity
        </legend>
        <input
          id="quantity-input"
          type="number"
          min={1}
          value={inputs.quantity}
          onChange={(e) => updateField('quantity', Math.max(1, Number(e.target.value)))}
          className="input-field"
        />
        <div className="mt-2 space-y-1">
          {BULK_TIERS.map((tier) => {
            const active = inputs.quantity >= tier.min && inputs.quantity <= tier.max;
            return (
              <div
                key={tier.label}
                className={`text-[10px] px-2 py-1 rounded transition-colors ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-400 font-medium'
                    : 'text-white/30'
                }`}
              >
                {active && '● '}{tier.label}
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* ── Market Pricing Mode ─────────────────────────── */}
      <fieldset className="card-field !border-amber-500/20">
        <legend className="field-legend text-amber-400">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Market Pricing Mode
        </legend>
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/50">Override with market prices</span>
          <button
            id="market-pricing-toggle"
            onClick={() => updateField('marketPricingMode', !inputs.marketPricingMode)}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              inputs.marketPricingMode
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                : 'bg-white/10'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                inputs.marketPricingMode ? 'translate-x-6' : ''
              }`}
            />
          </button>
        </div>
        {inputs.marketPricingMode && (
          <div className="mt-2 text-[10px] text-amber-400/70 bg-amber-500/10 rounded-lg px-3 py-2">
            Using market price overrides. Cost breakdown still shows production costs.
          </div>
        )}
      </fieldset>
    </div>
  );
}
