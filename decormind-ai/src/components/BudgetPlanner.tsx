'use client';

import { useState } from 'react';
import { DollarSign, Landmark, HelpCircle, TrendingUp, Info } from 'lucide-react';

interface BudgetItem {
  category: string;
  low: number;
  medium: number;
  premium: number;
}

interface BudgetPlannerProps {
  breakdown: BudgetItem[];
  lowTotal: number;
  mediumTotal: number;
  premiumTotal: number;
}

export default function BudgetPlanner({ breakdown, lowTotal, mediumTotal, premiumTotal }: BudgetPlannerProps) {
  const [selectedTier, setSelectedTier] = useState<'low' | 'medium' | 'premium'>('medium');

  // Format currency helper to standard Lakhs/Thousands system in INR
  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const activeTotal = selectedTier === 'low' ? lowTotal : selectedTier === 'medium' ? mediumTotal : premiumTotal;

  // Design tips per tier
  const tierTips = {
    low: [
      'Focus on modular pre-built furniture instead of heavy custom carpentry.',
      'Use high-grade washable matte interior paint instead of premium textured laminates.',
      'Adopt track light rails directly on the slab to skip costly false ceiling construction.',
      'Retain existing floor tiles; place dynamic natural-fiber jute rugs to mask imperfections.'
    ],
    medium: [
      'Introduce false ceiling borders with elegant recessed COB lighting.',
      'Construct a customized floating TV console using premium pre-laminated HDMR boards.',
      'Install click-lock SPC wood-finish planks directly over current floors for premium warmth.',
      'Use semi-custom linen curtains and custom upholstery on locally built sofa frames.'
    ],
    premium: [
      'Install full-room designer gypsum false ceilings with seamless smart magnetic tracks.',
      'Incorporate natural teak veneer sheets or fluted wooden panels with hidden doors.',
      'Upgrade to Italian marble or premium engineered oak flooring planks.',
      'Adopt fully motorized smart curtains, premium designer sofas, and customized architectural light guides.'
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex items-center space-x-2.5">
        <div className="p-2 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-400">
          <Landmark className="w-5 h-5" />
        </div>
        <div>
          <h3 className="title-font text-lg font-bold text-white">Renovation Budget Estimator (INR)</h3>
          <p className="text-slate-400 text-xs">Estimated costs for materials and modular labor in India</p>
        </div>
      </div>

      {/* Tier Selection Buttons */}
      <div className="grid grid-cols-3 gap-2.5 p-1 rounded-xl bg-dark-900 border border-white/5">
        {(['low', 'medium', 'premium'] as const).map((tier) => {
          const total = tier === 'low' ? lowTotal : tier === 'medium' ? mediumTotal : premiumTotal;
          const isActive = selectedTier === tier;
          return (
            <button
              key={tier}
              onClick={() => setSelectedTier(tier)}
              className={`py-3.5 px-3 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-gold-500 to-brand-500 text-dark-950 font-black shadow-gold-glow scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 font-medium'
              }`}
            >
              <div className="text-xs uppercase tracking-wider font-extrabold">{tier} Makeover</div>
              <div className="text-sm sm:text-base mt-0.5">{formatINR(total)}</div>
            </button>
          );
        })}
      </div>

      {/* Comparative Matrix Table */}
      <div className="glass-panel rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider">
                <th className="p-4">Renovation Category</th>
                <th className="p-4 text-right">Low Tier</th>
                <th className="p-4 text-right bg-gold-500/5">Medium Tier (Recommended)</th>
                <th className="p-4 text-right">Premium Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {breakdown.map((item, idx) => (
                <tr 
                  key={item.category + idx} 
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="p-4 font-semibold text-white">{item.category}</td>
                  <td className="p-4 text-right text-slate-400">{formatINR(item.low)}</td>
                  <td className="p-4 text-right text-gold-400 font-bold bg-gold-500/5">{formatINR(item.medium)}</td>
                  <td className="p-4 text-right text-brand-300">{formatINR(item.premium)}</td>
                </tr>
              ))}
              {/* Grand Total Row */}
              <tr className="bg-white/5 font-black text-sm">
                <td className="p-4 text-white uppercase tracking-wider">Estimated Grand Total</td>
                <td className="p-4 text-right text-slate-300">{formatINR(lowTotal)}</td>
                <td className="p-4 text-right text-gold-400 bg-gold-500/10 shadow-inner">{formatINR(mediumTotal)}</td>
                <td className="p-4 text-right text-brand-300">{formatINR(premiumTotal)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Savings and Optimization Advice Panel */}
      <div className="glass-card rounded-xl border border-white/5 p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full filter blur-2xl pointer-events-none"></div>
        
        <div className="flex items-center space-x-2.5 mb-4 text-gold-400">
          <Info className="w-5 h-5 shrink-0" />
          <h4 className="title-font font-bold text-sm text-white capitalize">
            Architectural Advice for {selectedTier} renovation
          </h4>
        </div>
        
        <ul className="space-y-2.5">
          {tierTips[selectedTier].map((tip, idx) => (
            <li key={idx} className="flex items-start text-xs text-slate-300 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 mr-2.5 shrink-0"></span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
