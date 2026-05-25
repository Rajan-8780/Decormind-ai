'use client';

import { useState } from 'react';
import { Copy, Check, Palette } from 'lucide-react';

interface ColorItem {
  name: string;
  hex: string;
  hsl: string;
  role: string;
}

interface ColorPaletteProps {
  colors: ColorItem[];
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (hex: string, index: number) => {
    navigator.clipboard.writeText(hex);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2.5">
        <div className="p-2 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-400">
          <Palette className="w-5 h-5" />
        </div>
        <div>
          <h3 className="title-font text-lg font-bold text-white">Curated Color Palette</h3>
          <p className="text-slate-400 text-xs">Architectural distribution guidelines (60-30-10 Rule)</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {colors.map((color, index) => {
          const isCopied = copiedIndex === index;
          return (
            <div
              key={color.hex + index}
              onClick={() => copyToClipboard(color.hex, index)}
              className="group relative rounded-xl overflow-hidden glass-panel glass-panel-hover border border-white/5 p-3 flex flex-col justify-between cursor-pointer active:scale-95 transition-all duration-300 shadow-md"
            >
              {/* Color Block Display */}
              <div 
                className="w-full aspect-[4/3] rounded-lg border border-white/10 shadow-inner group-hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden"
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end justify-center p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] text-white font-bold tracking-wide uppercase">Copy Hex</span>
                </div>
              </div>

              {/* Color Metadata Details */}
              <div className="mt-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white truncate max-w-[85%]">
                    {color.name}
                  </span>
                  {isCopied ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-500 group-hover:text-gold-400 transition-colors" />
                  )}
                </div>
                <div className="text-[10px] text-slate-400 font-mono tracking-wider font-semibold">
                  {color.hex}
                </div>
                <div className="text-[9px] text-slate-500 truncate mt-0.5">
                  {color.role}
                </div>
              </div>

              {/* Toast Overlay Banner */}
              {isCopied && (
                <div className="absolute inset-0 bg-emerald-950/90 backdrop-blur-xs flex flex-col items-center justify-center p-2 text-center transition-all">
                  <Check className="w-6 h-6 text-emerald-400 mb-1 animate-bounce" />
                  <span className="text-[10px] font-bold text-white">Copied Hex Code!</span>
                  <span className="text-[8px] text-slate-300 mt-0.5">{color.hex}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
