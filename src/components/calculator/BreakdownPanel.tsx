'use client';

import React from 'react';
import type { PriceBreakdown } from '@/lib/types';

interface Props {
  breakdown: PriceBreakdown;
}

interface CostItem {
  label: string;
  value: number;
  type: 'cost' | 'surcharge' | 'tax';
  icon: React.ReactNode;
  show?: boolean;
}

export default function BreakdownPanel({ breakdown }: Props) {
  const items: CostItem[] = [
    {
      label: 'Material Cost',
      value: breakdown.materialCost,
      type: 'cost',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      label: 'Time Cost',
      value: breakdown.timeCost,
      type: 'cost',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Machine Wear',
      value: breakdown.machineWear,
      type: 'cost',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: 'Electricity',
      value: breakdown.electricityCost,
      type: 'cost',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      label: 'Extra Equipment',
      value: breakdown.extraEquipmentCost,
      type: 'cost',
      show: breakdown.extraEquipmentCost > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
    },
    {
      label: 'Customization',
      value: breakdown.customizationCost,
      type: 'surcharge',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      label: 'Size Surcharge',
      value: breakdown.sizeCost,
      type: 'surcharge',
      show: breakdown.sizeCost > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      ),
    },
    {
      label: 'Multi-Color',
      value: breakdown.colorCost,
      type: 'surcharge',
      show: breakdown.colorCost > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      label: 'GST (18%)',
      value: breakdown.gstAmount,
      type: 'tax',
      show: breakdown.gstAmount > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
        </svg>
      ),
    },
    {
      label: 'Shipping',
      value: breakdown.shippingCost,
      type: 'tax',
      show: breakdown.shippingCost > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
    },
  ];

  const visibleItems = items.filter((i) => i.show !== false);

  const typeColors = {
    cost: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', icon: 'text-red-400/70' },
    surcharge: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-400', icon: 'text-orange-400/70' },
    tax: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', icon: 'text-yellow-400/70' },
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          Cost Breakdown
        </h2>
        <p className="text-xs text-white/40 mt-0.5">Live cost analysis per unit</p>
      </div>

      {/* ── Market Price Override Badge ─────────────────── */}
      {breakdown.isMarketPriceOverride && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 text-center">
          <p className="text-amber-400 text-xs font-medium">Market Price Override Active</p>
          <p className="text-amber-300 text-2xl font-bold mt-1">₹{breakdown.marketPrice.toLocaleString('en-IN')}</p>
        </div>
      )}

      {/* ── Base Production Cost ────────────────────────── */}
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
        <p className="text-xs text-white/40 mb-3 uppercase tracking-wider font-medium">Production Base Cost</p>
        <p className="text-2xl font-bold text-red-400">₹{breakdown.baseCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
      </div>

      {/* ── Cost Items ──────────────────────────────────── */}
      <div className="space-y-2">
        {visibleItems.map((item) => {
          const colors = typeColors[item.type];
          return (
            <div
              key={item.label}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-300 ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-center gap-3">
                <span className={colors.icon}>{item.icon}</span>
                <span className="text-sm text-white/80">{item.label}</span>
              </div>
              <span className={`text-sm font-semibold ${colors.text}`}>
                ₹{item.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Discount Info ──────────────────────────────── */}
      {breakdown.discountPercent > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-emerald-400 font-medium">Bulk Discount Applied</span>
          <span className="text-emerald-300 font-bold text-lg">-{breakdown.discountPercent}%</span>
        </div>
      )}
    </div>
  );
}
