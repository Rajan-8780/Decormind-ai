'use client';

import { useState } from 'react';
import { Download, FileText, Printer, CheckCircle, HelpCircle } from 'lucide-react';

interface DesignReportProps {
  project: {
    roomType: string;
    style: string;
    date: string;
    originalImage: string;
    redesignedImage: string;
    analysis: {
      dimensions: string;
      lighting: string;
      walls: string;
      furnitureLayout: string;
      colorHarmony: string;
      ceilingOptions: string;
      flooringSuggestions: string;
      spaceSavingIdeas: string;
      roadmap: string[];
    };
    colorPalette: { name: string; hex: string; role: string }[];
    budget: { lowTotal: number; mediumTotal: number; premiumTotal: number };
  };
}

export default function DesignReport({ project }: DesignReportProps) {
  const [loading, setLoading] = useState(false);

  // Print trigger
  const handlePrint = () => {
    window.print();
  };

  // Automated jspdf + html2canvas PDF download
  const handleDownloadPdf = async () => {
    setLoading(true);
    try {
      // Dynamic import to prevent SSR server crashes during Next compilation
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;

      const element = document.getElementById('decormind-printable-report');
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2, // High resolution
        useCORS: true, // Allow cross-domain image rendering
        backgroundColor: '#07080a',
        logging: false
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`DecorMind_AI_Report_${project.roomType.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      // Fallback to native print to PDF if canvas fails
      window.print();
    } finally {
      setLoading(false);
    }
  };

  const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Exporter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl glass-panel border border-white/5">
        <div className="flex items-center space-x-3 text-slate-300">
          <FileText className="w-6 h-6 text-gold-500 shrink-0 animate-pulse" />
          <div>
            <h4 className="title-font font-bold text-sm text-white">Renovation Concept Dossier Ready</h4>
            <p className="text-slate-400 text-xs">Print or export to PDF to show your local contractors</p>
          </div>
        </div>

        <div className="flex space-x-2.5 w-full sm:w-auto">
          {/* Native Print button */}
          <button
            onClick={handlePrint}
            className="flex-1 sm:flex-initial py-2.5 px-4 rounded-xl text-xs font-black bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center space-x-2 active:scale-95 transition-all duration-300"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>

          {/* Canvas PDF download button */}
          <button
            onClick={handleDownloadPdf}
            disabled={loading}
            className="flex-1 sm:flex-initial py-2.5 px-5 rounded-xl text-xs font-black bg-gradient-to-r from-gold-500 to-brand-500 hover:from-gold-600 hover:to-brand-600 text-dark-950 shadow-gold-glow flex items-center justify-center space-x-2 disabled:opacity-50 active:scale-95 transition-all duration-300"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>{loading ? 'Compiling PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Exporter layout printable DOM template container */}
      <div className="hidden">
        <div 
          id="decormind-printable-report"
          className="w-[800px] p-12 bg-dark-950 text-slate-200 space-y-8 font-sans"
        >
          {/* Header */}
          <div className="border-b border-white/10 pb-6 flex items-center justify-between">
            <div>
              <h1 className="title-font text-3xl font-black text-white tracking-tight">
                DecorMind<span className="text-gold-500">.ai</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-widest mt-1">
                AI ARCHITECTURAL PLANNER • CONCEPT DESIGN
              </p>
            </div>
            <div className="text-right text-xs">
              <div className="text-white font-semibold">Project ID: DM-RE-{Math.floor(Math.random() * 10000)}</div>
              <div className="text-slate-400 mt-0.5">Date Created: {project.date}</div>
            </div>
          </div>

          {/* Subject info */}
          <div className="grid grid-cols-2 gap-6 bg-white/5 p-4 rounded-xl border border-white/5 text-xs">
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider block">Target Room Type</span>
              <span className="text-white font-bold text-sm mt-0.5 block">{project.roomType}</span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold uppercase tracking-wider block">Selected Style Theme</span>
              <span className="text-gold-400 font-bold text-sm mt-0.5 block">{project.style}</span>
            </div>
          </div>

          {/* Visual Previews side-by-side */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Before Image (Original)</span>
              <div className="rounded-xl overflow-hidden aspect-[4/3] border border-white/10">
                <img src={project.originalImage} className="w-full h-full object-cover" alt="Before" />
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">After Image (Concept Proposal)</span>
              <div className="rounded-xl overflow-hidden aspect-[4/3] border border-gold-500/20 shadow-md">
                <img src={project.redesignedImage} className="w-full h-full object-cover" alt="After" />
              </div>
            </div>
          </div>

          {/* Spatial Analysis details */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="title-font text-lg font-bold text-white border-b border-white/5 pb-2">
              1. Spatial & Architectural Analysis
            </h2>
            <div className="grid grid-cols-2 gap-6 text-xs leading-relaxed">
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-gold-400">Space Dimensions:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.dimensions}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gold-400">Lighting Conditions:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.lighting}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gold-400">Walls & Panel Focus:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.walls}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-gold-400">Furniture & Circulation:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.furnitureLayout}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gold-400">Flooring & Textures:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.flooringSuggestions}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gold-400">Space-Saving Tactic:</h3>
                  <p className="text-slate-300 mt-0.5">{project.analysis.spaceSavingIdeas}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Color palette */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="title-font text-lg font-bold text-white border-b border-white/5 pb-2">
              2. Recommended Color Palette
            </h2>
            <div className="flex gap-3">
              {project.colorPalette.map((color, idx) => (
                <div key={idx} className="flex-1 p-3 rounded-lg border border-white/10 text-center bg-white/5">
                  <div className="w-full h-8 rounded-md mb-2" style={{ backgroundColor: color.hex }}></div>
                  <div className="text-[10px] font-bold text-white truncate">{color.name}</div>
                  <div className="text-[9px] text-slate-400 font-mono mt-0.5">{color.hex}</div>
                  <div className="text-[8px] text-slate-500 mt-0.5 truncate">{color.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Estimates */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="title-font text-lg font-bold text-white border-b border-white/5 pb-2">
              3. Renovation Budget Breakdown (INR)
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Low Budget</span>
                <span className="text-base font-extrabold text-slate-300 mt-1 block">
                  {formatINR(project.budget.lowTotal)}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-gold-500/10 border border-gold-500/20">
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider block">Medium Budget</span>
                <span className="text-base font-extrabold text-gold-400 mt-1 block">
                  {formatINR(project.budget.mediumTotal)}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Premium Budget</span>
                <span className="text-base font-extrabold text-brand-300 mt-1 block">
                  {formatINR(project.budget.premiumTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Roadmap */}
          <div className="space-y-4 pt-4 border-t border-white/10 page-break-before">
            <h2 className="title-font text-lg font-bold text-white border-b border-white/5 pb-2">
              4. Renovation Roadmap & Steps
            </h2>
            <div className="space-y-2.5">
              {project.analysis.roadmap.map((step, idx) => (
                <div key={idx} className="flex items-start text-xs text-slate-300 leading-relaxed">
                  <div className="w-5 h-5 rounded-full bg-gold-500 text-dark-950 font-black flex items-center justify-center mr-3 text-[10px] shrink-0">
                    {idx + 1}
                  </div>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer print note */}
          <div className="border-t border-white/10 pt-6 text-center text-[10px] text-slate-500 leading-relaxed">
            Report compiled by DecorMind AI. All suggestions, products, and budgets are estimates calculated via advanced space planning algorithms and should be verified with registered local contractors before purchasing.
          </div>
        </div>
      </div>
    </div>
  );
}
