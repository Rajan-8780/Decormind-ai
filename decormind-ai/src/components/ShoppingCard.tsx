'use client';

import { ShoppingBag, ArrowUpRight, ShieldCheck, Ruler } from 'lucide-react';

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  buyUrl: string;
  dimensions: string;
  material: string;
}

interface ShoppingCardProps {
  items: ShoppingItem[];
}

export default function ShoppingCard({ items }: ShoppingCardProps) {
  // Format currency helper to standard Thousands system in INR
  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Helper to generate search URLs for Indian ecommerce
  const getSearchUrl = (productName: string) => {
    const searchString = encodeURIComponent(productName);
    return `https://www.amazon.in/s?k=${searchString}`;
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-400">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="title-font text-lg font-bold text-white">Suggested Shopping Guide</h3>
            <p className="text-slate-400 text-xs">Matching pieces and lighting recommended for this concept</p>
          </div>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="group rounded-xl overflow-hidden glass-panel glass-panel-hover border border-white/5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-lg"
          >
            {/* Product Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-dark-900 border-b border-white/5">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-dark-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold text-gold-400 border border-white/5">
                {item.category}
              </div>
            </div>

            {/* Product Details */}
            <div className="p-5 flex-grow space-y-4">
              <div className="space-y-1.5">
                <h4 className="title-font text-sm font-bold text-white leading-snug group-hover:text-gold-400 transition-colors truncate">
                  {item.name}
                </h4>
                <div className="text-base font-extrabold text-white">
                  {formatINR(item.price)}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/5 pt-3 text-[11px]">
                {/* Dimensions */}
                <div className="flex items-center text-slate-300 space-x-2">
                  <Ruler className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  <span className="text-slate-400 font-medium">Recommended:</span>
                  <span className="text-white truncate max-w-[60%]">{item.dimensions}</span>
                </div>
                {/* Material */}
                <div className="flex items-start text-slate-300 space-x-2 leading-tight">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-slate-400 font-medium">Material: </span>
                    <span className="text-white font-normal">{item.material}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* External Call to action Link */}
            <div className="p-5 pt-0">
              <a
                href={getSearchUrl(item.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-lg text-xs font-black bg-white/5 hover:bg-gold-500 hover:text-dark-950 text-white border border-white/10 hover:border-gold-400 shadow-sm flex items-center justify-center space-x-1.5 active:scale-98 transition-all duration-300"
              >
                <span>Find Match on Amazon</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
