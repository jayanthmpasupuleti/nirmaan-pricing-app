'use client';

import React, { useState } from 'react';
import type { CalculatorInputs, PriceBreakdown } from '@/lib/types';
import { exportToPDF, exportToCSV } from '@/utils/export';
import { isSupabaseConfigured, saveQuote } from '@/lib/supabase';

interface Props {
  inputs: CalculatorInputs;
  breakdown: PriceBreakdown;
  onReset: () => void;
}

export default function ResultPanel({ inputs, breakdown, onReset }: Props) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSaveQuote = async () => {
    try {
      setSaving(true);
      await saveQuote({
        product_type: inputs.productType,
        parameters_json: JSON.stringify(inputs),
        price: breakdown.totalPrice,
        profit: breakdown.totalProfit,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // Supabase not configured or save failed
      alert('Quote saving requires Supabase configuration. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Summary
        </h2>
        <p className="text-xs text-white/40 mt-0.5">Final pricing & profit analysis</p>
      </div>

      {/* ── Final Price Card ────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600/20 via-violet-600/20 to-purple-600/20 border border-indigo-500/20 p-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <p className="text-xs text-indigo-300/70 uppercase tracking-widest font-medium">Price Per Unit</p>
        <p className="text-4xl font-bold text-white mt-2 tabular-nums">
          ₹{breakdown.finalPricePerUnit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </p>
        {breakdown.discountPercent > 0 && (
          <p className="text-xs text-indigo-300/60 mt-1">After {breakdown.discountPercent}% bulk discount</p>
        )}
      </div>

      {/* ── Total Price ──────────────────────────────────── */}
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-5">
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-white/50">Total Price</span>
          <span className="text-xs text-white/30">×{inputs.quantity} units</span>
        </div>
        <p className="text-3xl font-bold text-white mt-1 tabular-nums">
          ₹{breakdown.totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* ── Profit Section ──────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4">
          <p className="text-[10px] text-emerald-400/70 uppercase tracking-wider font-medium">Profit / Unit</p>
          <p className={`text-xl font-bold mt-1 tabular-nums ${breakdown.profitPerUnit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            ₹{breakdown.profitPerUnit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4">
          <p className="text-[10px] text-emerald-400/70 uppercase tracking-wider font-medium">Total Profit</p>
          <p className={`text-xl font-bold mt-1 tabular-nums ${breakdown.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            ₹{breakdown.totalProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* ── Profit Margin % ──────────────────────────────── */}
      {breakdown.baseCost > 0 && (
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-white/50">Profit Margin</span>
            <span className={`text-sm font-bold ${breakdown.profitPerUnit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {((breakdown.profitPerUnit / breakdown.finalPricePerUnit) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                breakdown.profitPerUnit >= 0
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                  : 'bg-gradient-to-r from-red-500 to-red-400'
              }`}
              style={{
                width: `${Math.min(100, Math.max(0, (breakdown.profitPerUnit / breakdown.finalPricePerUnit) * 100))}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* ── Break-Even ──────────────────────────────────── */}
      {breakdown.breakEvenUnits > 0 && (
        <div className="rounded-xl bg-blue-500/10 border border-blue-500/20 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-400/70 font-medium">Break-Even</p>
            <p className="text-xs text-white/40 mt-0.5">Units to recover costs</p>
          </div>
          <p className="text-2xl font-bold text-blue-400">{breakdown.breakEvenUnits}</p>
        </div>
      )}

      {/* ── Actions ──────────────────────────────────────── */}
      <div className="space-y-2 pt-2">
        <button
          id="export-pdf-btn"
          onClick={() => exportToPDF(inputs, breakdown)}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export PDF Quote
        </button>

        <button
          id="export-csv-btn"
          onClick={() => exportToCSV(inputs, breakdown)}
          className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/80 text-sm font-medium transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>

        {isSupabaseConfigured() && (
          <button
            id="save-quote-btn"
            onClick={handleSaveQuote}
            disabled={saving}
            className="w-full py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/20 text-emerald-400 text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saved ? '✓ Quote Saved!' : saving ? 'Saving...' : 'Save Quote'}
          </button>
        )}

        <button
          id="reset-btn"
          onClick={onReset}
          className="w-full py-2.5 px-4 rounded-xl text-white/40 hover:text-white/60 text-xs transition-colors"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
