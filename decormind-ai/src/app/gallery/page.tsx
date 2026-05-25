'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Compass, Landmark, Sparkles, ArrowRight, Trash2, HeartCrack } from 'lucide-react';
import { storage, DesignProject } from '@/lib/storage';

export default function Gallery() {
  const [projects, setProjects] = useState<DesignProject[]>([]);
  const router = useRouter();

  // Load saved designs
  useEffect(() => {
    setProjects(storage.getAllProjects());
  }, []);

  // Format currency helper to standard Lakhs/Thousands system in INR
  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Activate a design (moves it to top of list and opens Dashboard)
  const handleOpenInStudio = (proj: DesignProject) => {
    storage.saveProject(proj); // Saves it, which implicitly pushes it to index 0 (top of stack)
    router.push('/dashboard');
  };

  // Delete project
  const handleDelete = (id: string, e: any) => {
    e.stopPropagation();
    storage.deleteProject(id);
    setProjects(storage.getAllProjects());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 relative z-10">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0"></div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 relative z-10">
        <div className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1 rounded-full text-xs font-bold text-gold-400">
          <Heart className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
          <span>Renovation Gallery</span>
        </div>
        <h2 className="title-font text-2xl sm:text-4xl font-black text-white">Your Saved Renovations</h2>
        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
          Re-open spatial reports, compare budgets in INR, or consult the AI Assistant on any previously generated design.
        </p>
      </div>

      {/* Grid Catalog */}
      <div className="relative z-10">
        {projects.length === 0 ? (
          <div className="glass-panel p-16 rounded-3xl border border-white/5 text-center flex flex-col items-center justify-center space-y-4 max-w-md mx-auto">
            <HeartCrack className="w-12 h-12 text-slate-500 animate-pulse" />
            <h4 className="title-font text-base font-bold text-white">No saved concepts yet</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Upload a photo of your living room, modular kitchen, or bedroom in the studio to generate a makeover.
            </p>
            <div className="pt-2">
              <button
                onClick={() => router.push('/dashboard')}
                className="py-2.5 px-5 rounded-xl text-xs font-bold bg-gradient-to-r from-gold-500 to-brand-500 text-dark-950 flex items-center justify-center space-x-1.5 shadow-gold-glow"
              >
                <span>Enter Studio</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => handleOpenInStudio(proj)}
                className="group rounded-2xl overflow-hidden glass-panel glass-panel-hover border border-white/5 cursor-pointer flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-xl"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[4/3] overflow-hidden bg-dark-900 border-b border-white/5">
                  <img
                    src={proj.redesignedImage}
                    alt={proj.roomType}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-dark-950/80 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[9px] font-bold text-gold-400 border border-white/5 tracking-wider uppercase">
                    {proj.roomType}
                  </div>
                  {proj.id === 'sample-project-1' && (
                    <div className="absolute top-3 right-3 bg-emerald-500 text-dark-950 font-black px-2 py-0.5 rounded text-[8px] tracking-wide uppercase">
                      Demo
                    </div>
                  )}
                </div>

                {/* Meta details */}
                <div className="p-5 flex-grow space-y-4">
                  <div className="space-y-1">
                    <h3 className="title-font text-base font-extrabold text-white leading-tight group-hover:text-gold-400 transition-colors">
                      {proj.style}
                    </h3>
                    <span className="text-[10px] text-slate-500 block font-medium">Created: {proj.date}</span>
                  </div>

                  {/* Summary list */}
                  <div className="space-y-2 border-t border-white/5 pt-3 text-[11px] leading-relaxed">
                    <div className="flex items-center text-slate-300 space-x-2">
                      <Compass className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span className="text-slate-400">Layout Focus:</span>
                      <span className="text-white truncate max-w-[65%]">
                        {proj.analysis.spaceSavingIdeas}
                      </span>
                    </div>
                    <div className="flex items-center text-slate-300 space-x-2">
                      <Landmark className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span className="text-slate-400">Medium Budget:</span>
                      <span className="text-gold-400 font-bold">
                        {formatINR(proj.budget.mediumTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-5 pt-0 flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleOpenInStudio(proj)}
                    className="flex-grow py-2.5 rounded-xl text-xs font-black bg-white/5 hover:bg-gold-500 hover:text-dark-950 text-white border border-white/10 hover:border-gold-400 flex items-center justify-center space-x-1 active:scale-95 transition-all duration-300"
                  >
                    <span>Open in Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Trash control (Disabled for reference demo concept) */}
                  {proj.id !== 'sample-project-1' ? (
                    <button
                      onClick={(e) => handleDelete(proj.id, e)}
                      className="p-2.5 rounded-xl bg-red-950/20 text-slate-400 hover:text-red-400 border border-white/5 hover:border-red-500/20 active:scale-90 transition-all"
                      title="Delete Makeover"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="w-9 h-9 shrink-0" />
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
