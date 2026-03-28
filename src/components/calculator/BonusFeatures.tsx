'use client';

import React from 'react';
import type { CalculatorInputs } from '@/lib/types';

interface Props {
  inputs: CalculatorInputs;
  updateField: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

export default function BonusFeatures({ inputs, updateField }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Advanced Options
        </h2>
        <p className="text-xs text-white/40 mt-0.5">GST, shipping, and profit adjustments</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* ── GST Toggle ──────────────────────────────────── */}
        <div className="card-field">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 font-medium">GST (18%)</p>
              <p className="text-[10px] text-white/40">Add goods & services tax</p>
            </div>
            <button
              id="gst-toggle"
              onClick={() => updateField('gstEnabled', !inputs.gstEnabled)}
              className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                inputs.gstEnabled
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                  : 'bg-white/10'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  inputs.gstEnabled ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* ── Shipping Cost ────────────────────────────────── */}
        <div className="card-field">
          <label className="text-sm text-white/80 font-medium block">Shipping Cost</label>
          <p className="text-[10px] text-white/40 mb-2">Per unit shipping charge</p>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">₹</span>
            <input
              id="shipping-input"
              type="number"
              min={0}
              value={inputs.shippingCost}
              onChange={(e) => updateField('shippingCost', Number(e.target.value))}
              className="input-field !pl-7"
            />
          </div>
        </div>

        {/* ── Profit Margin Slider ─────────────────────────── */}
        <div className="card-field sm:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 font-medium">Profit Margin Markup</p>
              <p className="text-[10px] text-white/40">Additional % markup on calculated price</p>
            </div>
            <span className="text-sm font-bold text-emerald-400 tabular-nums">
              +{inputs.profitMarginPercent}%
            </span>
          </div>
          <input
            id="profit-margin-slider"
            type="range"
            min={0}
            max={200}
            step={5}
            value={inputs.profitMarginPercent}
            onChange={(e) => updateField('profitMarginPercent', Number(e.target.value))}
            className="w-full mt-2 accent-emerald-500 h-2 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-400
              [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-emerald-500/30
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/20 mt-1">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
            <span>150%</span>
            <span>200%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
