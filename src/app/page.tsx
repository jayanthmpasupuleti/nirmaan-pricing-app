'use client';

import React from 'react';
import { usePricingCalculator } from '@/hooks/usePricingCalculator';
import InputPanel from '@/components/calculator/InputPanel';
import BreakdownPanel from '@/components/calculator/BreakdownPanel';
import ResultPanel from '@/components/calculator/ResultPanel';
import BonusFeatures from '@/components/calculator/BonusFeatures';

export default function HomePage() {
  const {
    inputs, updateField, resetInputs, priceBreakdown,
    allProducts, addCustomProduct,
    savedConfigs, saveConfig, loadConfig, deleteConfig
  } = usePricingCalculator();

  return (
    <div className="relative z-10 min-h-screen">
      {/* ── Top Bar ─────────────────────────────────────── */}
      <header className="border-b border-white/[0.06] bg-white/[0.02] backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight">
                Nexo <span className="text-indigo-400">Pricing Engine</span>
              </h1>
              <p className="text-[10px] text-white/30 -mt-0.5">3D Print Cost Calculator</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30 bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Updates
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ─────────────────────────────────── */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ── Bonus Features (Top Bar) ───────────────────── */}
        <div className="mb-6 opacity-0 animate-fade-in-up">
          <BonusFeatures inputs={inputs} updateField={updateField} />
        </div>

        {/* ── Three-Panel Grid ───────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel — Inputs */}
          <div className="lg:col-span-4 opacity-0 animate-fade-in-up animate-delay-100">
            <div className="lg:sticky lg:top-24 panel-scroll lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2">
              <InputPanel
                inputs={inputs}
                updateField={updateField}
                allProducts={allProducts}
                addCustomProduct={addCustomProduct}
                savedConfigs={savedConfigs}
                saveConfig={saveConfig}
                loadConfig={loadConfig}
                deleteConfig={deleteConfig}
              />
            </div>
          </div>

          {/* Center Panel — Breakdown */}
          <div className="lg:col-span-4 opacity-0 animate-fade-in-up animate-delay-200">
            <BreakdownPanel breakdown={priceBreakdown} />
          </div>

          {/* Right Panel — Results */}
          <div className="lg:col-span-4 opacity-0 animate-fade-in-up animate-delay-300">
            <div className="lg:sticky lg:top-24">
              <ResultPanel
                inputs={inputs}
                breakdown={priceBreakdown}
                onReset={resetInputs}
              />
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-white/[0.04] mt-12 py-6">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-white/20">
          <p>Nexo Pricing Engine — Built for 3D Print Businesses</p>
          <p>v1.0</p>
        </div>
      </footer>
    </div>
  );
}
