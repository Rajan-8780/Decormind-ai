'use client';

import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Sparkles, Upload, Camera, Compass, Layers, AlertCircle, RefreshCw, Palette, Landmark, ShoppingBag, Checklist, FileText, CheckCircle2, History } from 'lucide-react';
import { storage, DesignProject, SAMPLE_PROJECT } from '@/lib/storage';
import ImageSlider from '@/components/ImageSlider';
import ColorPalette from '@/components/ColorPalette';
import BudgetPlanner from '@/components/BudgetPlanner';
import ShoppingCard from '@/components/ShoppingCard';
import DesignReport from '@/components/DesignReport';

export default function Dashboard() {
  // Application State
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [roomType, setRoomType] = useState<string>('Living Room');
  const [selectedStyle, setSelectedStyle] = useState<string>('Modern');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'analysis' | 'budget' | 'colors' | 'shopping' | 'report'>('analysis');
  const [currentProject, setCurrentProject] = useState<DesignProject | null>(null);
  const [projectsList, setProjectsList] = useState<DesignProject[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [tipIndex, setTipIndex] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Rotating design tips to show during loading
  const loadingTips = [
    'Measuring ceiling heights: Standard Indian ceilings are 9.5 to 10.5 feet. Recessed gypsum borders help increase perceived height.',
    'Maximizing daylight: Keep window walkways clear. Adopt light linen curtains to let soft rays bounce off the walls.',
    'The 60-30-10 Color Rule: 60% base color (walls), 30% secondary (woodwork, floor planks), 10% bold accent (cushions, wall slats).',
    'Understanding low maintenance: SPC click flooring is highly water-resistant, durable, and easily cleans compared to standard carpets.',
    'Smart small-spaces: Switch bulky wooden consoles with sleek wall-hung floating units to gain 35% more walkable floor space.',
    'TV mounting guide: The center of your television screen should align with your seated eye level, typically 42 inches from the floor.',
    'Modular planning: For modular kitchens, the structural working triangle (hob, sink, fridge) should ideally measure between 12 to 26 feet.'
  ];

  // Rotate tips
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setTipIndex((prev) => (prev + 1) % loadingTips.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  // Load history from local storage
  useEffect(() => {
    const list = storage.getAllProjects();
    setProjectsList(list);
    if (list.length > 0) {
      setCurrentProject(list[0]);
    } else {
      // Default to sample if empty
      setCurrentProject(SAMPLE_PROJECT);
    }
  }, []);

  // Handle image selections
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setErrorMsg(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and drop events
  const handleDragOver = (e: any) => e.preventDefault();
  const handleDrop = (e: any) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setErrorMsg(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger input file click
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle generation call
  const handleGenerate = async () => {
    if (!imagePreview) {
      setErrorMsg('Please upload a room photo first.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setActiveTab('analysis');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imagePreview,
          roomType,
          style: selectedStyle
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error during design analysis.');
      }

      const generatedProject: DesignProject = await response.json();
      
      // Save to localStorage
      storage.saveProject(generatedProject);
      
      // Update local states
      setCurrentProject(generatedProject);
      setProjectsList(storage.getAllProjects());
      setImagePreview(null); // Reset upload box
      
      // Canvas confetti celebration!
      try {
        const confetti = (await import('canvas-confetti')).default;
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#cb9b27', '#ffffff', '#7f5539']
        });
      } catch (cErr) {
        console.log('Confetti failed silently', cErr);
      }

    } catch (error: any) {
      console.error('Error generating design:', error);
      setErrorMsg(error.message || 'Failed to connect to AI server. Please check your Gemini API key configuration.');
    } finally {
      setIsLoading(false);
    }
  };

  // Load a project from history
  const handleLoadProject = (proj: DesignProject) => {
    setCurrentProject(proj);
    setActiveTab('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete project
  const handleDeleteProject = (id: string, e: any) => {
    e.stopPropagation();
    storage.deleteProject(id);
    const list = storage.getAllProjects();
    setProjectsList(list);
    if (list.length > 0) {
      setCurrentProject(list[0]);
    } else {
      setCurrentProject(SAMPLE_PROJECT);
    }
  };

  const roomTypes = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Home Office', 'Dining Room'];
  const designStyles = ['Modern', 'Scandinavian', 'Japandi Fusion', 'Traditional Indian', 'Luxury Hotel Aesthetic', 'Industrial', 'Wooden Rustic', 'Smart Small-space'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative z-10">
      {/* Dynamic Background Pattern overlay */}
      <div className="absolute inset-0 grid-bg z-0 pointer-events-none opacity-20"></div>

      {/* Grid: Inputs (Left) and Analysis Result Output (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Upload & Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6 shadow-xl relative overflow-hidden">
            {/* Design header */}
            <div>
              <h2 className="title-font text-xl font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-gold-500" />
                <span>Makeover Studio</span>
              </h2>
              <p className="text-slate-400 text-xs">Transform any room instantly with expert AI logic</p>
            </div>

            {/* Upload Zone container */}
            <div 
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`relative border-2 border-dashed rounded-xl aspect-[4/3] flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                imagePreview 
                  ? 'border-gold-500/40 bg-gold-500/5' 
                  : 'border-white/10 hover:border-gold-500/30 hover:bg-white/5 bg-dark-900/60'
              }`}
            >
              {imagePreview ? (
                <div className="w-full h-full relative p-2">
                  <img 
                    src={imagePreview} 
                    alt="Space preview" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setImagePreview(null); }}
                    className="absolute top-4 right-4 bg-dark-950/80 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-red-400 border border-white/5 hover:bg-red-950/50"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Upload Room Photo</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Drag and drop or click to browse</span>
                  </div>
                </div>
              )}
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            {/* Configuration Selectors */}
            <div className="space-y-4">
              {/* Room Type */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  1. Room Type Selection
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-white text-xs font-medium focus:border-gold-500 focus:outline-none"
                >
                  {roomTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Style Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  2. Choose Interior Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-white text-xs font-medium focus:border-gold-500 focus:outline-none"
                >
                  {designStyles.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Error notifications */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Action button */}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !imagePreview}
              className="w-full py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-gold-500 to-brand-500 hover:from-gold-600 hover:to-brand-600 text-dark-950 shadow-gold-glow flex items-center justify-center space-x-2 disabled:opacity-40 disabled:cursor-not-allowed active:scale-98 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 stroke-[2.5]" />
              <span>{isLoading ? 'AI Analyzing...' : 'Generate New Room'}</span>
            </button>
          </div>

          {/* History / Recent Designs */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4 shadow-xl">
            <h3 className="title-font text-sm font-bold text-white flex items-center space-x-2">
              <History className="w-4 h-4 text-gold-500" />
              <span>Makeover History</span>
            </h3>
            
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {projectsList.length === 0 ? (
                <div className="text-center py-4 text-slate-500 text-xs">
                  No saved makeovers. They will appear here.
                </div>
              ) : (
                projectsList.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => handleLoadProject(proj)}
                    className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
                      currentProject?.id === proj.id
                        ? 'bg-gold-500/5 border-gold-500/20'
                        : 'border-white/5 bg-white/2 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 overflow-hidden">
                      <img 
                        src={proj.originalImage} 
                        className="w-10 h-10 object-cover rounded-lg shrink-0"
                        alt="Project mini preview"
                      />
                      <div className="overflow-hidden">
                        <span className="text-[11px] font-bold text-white block truncate">{proj.roomType}</span>
                        <span className="text-[9px] text-slate-400 block truncate">{proj.style} • {proj.date}</span>
                      </div>
                    </div>
                    {/* Delete button (Avoid deleting demo project) */}
                    {proj.id !== 'sample-project-1' && (
                      <button 
                        onClick={(e) => handleDeleteProject(proj.id, e)}
                        className="p-1 rounded-md text-slate-505 hover:text-red-400 hover:bg-white/5 text-slate-500"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Active Workspace Results Display */}
        <div className="lg:col-span-8 space-y-6">
          {isLoading ? (
            /* Premium Loader Space */
            <div className="glass-panel p-10 sm:p-20 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden aspect-[4/3] lg:aspect-auto min-h-[500px] shadow-2xl">
              <div className="absolute inset-0 grid-bg opacity-30"></div>
              <div className="absolute top-[-100px] left-1/4 glow-orb-gold"></div>
              
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-gold-500/20 animate-ping"></div>
                <div className="absolute inset-2 rounded-full border-4 border-gold-500/10 animate-pulse"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-gold-500 border-r-transparent border-l-transparent border-b-transparent animate-spin"></div>
                <Layers className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-gold-500 stroke-[2]" />
              </div>

              <div className="space-y-2 relative z-10 max-w-lg">
                <h3 className="title-font text-xl font-black text-white">DecorMind AI is Designing</h3>
                <p className="text-slate-400 text-xs uppercase tracking-widest font-mono">Multimodal Spatial Analysis Engine running...</p>
              </div>

              {/* Glowing animated loading progress bar */}
              <div className="w-full max-w-sm h-1.5 rounded-full bg-white/5 border border-white/10 overflow-hidden relative z-10 shadow-inner">
                <div className="h-full progress-bar-animated w-full"></div>
              </div>

              {/* Rotating architectural advice panels */}
              <div className="glass-card max-w-md p-4 rounded-xl border border-white/5 relative z-10 shadow-md">
                <div className="text-[10px] uppercase font-bold text-gold-500 tracking-wider mb-1.5 flex items-center justify-center space-x-1">
                  <span>💡 Professional Design Tip</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed animate-fade-in">
                  {loadingTips[tipIndex]}
                </p>
              </div>
            </div>
          ) : currentProject ? (
            /* Analysis Results Board */
            <div className="space-y-6 animate-fade-in">
              {/* Comparative before/after slider display */}
              <div className="glass-panel p-4 rounded-3xl border border-white/5 shadow-2xl relative">
                {currentProject.id === 'sample-project-1' && (
                  <div className="absolute top-6 left-6 z-20 bg-gold-500 text-dark-950 font-black px-2.5 py-1 rounded-md text-[9px] uppercase tracking-wider shadow-gold-glow animate-pulse">
                    Demo Concept
                  </div>
                )}
                <ImageSlider 
                  original={currentProject.originalImage} 
                  redesigned={currentProject.redesignedImage} 
                />
              </div>

              {/* Action Tab Controllers */}
              <div className="flex border-b border-white/5 overflow-x-auto no-print pr-2 select-none">
                {[
                  { id: 'analysis', label: 'Space Analysis', icon: Compass },
                  { id: 'budget', label: 'Renovation Budget', icon: Landmark },
                  { id: 'colors', label: 'Color Schemes', icon: Palette },
                  { id: 'shopping', label: 'Shopping Guide', icon: ShoppingBag },
                  { id: 'report', label: 'PDF Dossier', icon: FileText }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center space-x-2 py-4 px-5 border-b-2 font-bold text-xs shrink-0 transition-all ${
                        isActive
                          ? 'border-gold-500 text-gold-400'
                          : 'border-transparent text-slate-400 hover:text-white hover:border-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tabs Content Switchboards */}
              <div className="pt-2">
                {activeTab === 'analysis' && (
                  <div className="space-y-6">
                    {/* Architectural Spatial report */}
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
                      <div className="flex items-center space-x-2">
                        <Compass className="w-5 h-5 text-gold-500" />
                        <h3 className="title-font text-base font-bold text-white">Spatial Analysis Report</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed">
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Estimated Dimensions</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.dimensions}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Lighting & Daylight</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.lighting}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Walls & Focus areas</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.walls}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Outdated/Worn Elements</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.outdatedElements}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Furniture Circulation</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.furnitureLayout}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Storage Optimization</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.storageIssues}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Ceiling Possibilities</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.ceilingOptions}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Flooring suggestions</span>
                            <p className="text-slate-300 mt-1">{currentProject.analysis.flooringSuggestions}</p>
                          </div>
                        </div>
                      </div>

                      {/* Space-Saving Alert box */}
                      <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/10 text-xs">
                        <span className="text-[10px] font-extrabold text-gold-400 uppercase tracking-wide block mb-1">
                          ⚡ Key Space-Saving Recommendation
                        </span>
                        <p className="text-slate-300 leading-relaxed">{currentProject.analysis.spaceSavingIdeas}</p>
                      </div>
                    </div>

                    {/* Renovation Roadmap steps */}
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-5 h-5 text-gold-500" />
                        <h3 className="title-font text-base font-bold text-white">Renovation Roadmap</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {currentProject.analysis.roadmap.map((step, idx) => (
                          <div 
                            key={idx}
                            className="flex items-start p-3 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-colors"
                          >
                            <div className="w-5 h-5 rounded-full bg-gold-500 text-dark-950 font-black flex items-center justify-center text-[10px] mr-3.5 shrink-0 mt-0.5 shadow-sm">
                              {idx + 1}
                            </div>
                            <span className="text-xs text-slate-300 leading-relaxed">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'budget' && (
                  <BudgetPlanner 
                    breakdown={currentProject.budget.breakdown} 
                    lowTotal={currentProject.budget.lowTotal} 
                    mediumTotal={currentProject.budget.mediumTotal} 
                    premiumTotal={currentProject.budget.premiumTotal} 
                  />
                )}

                {activeTab === 'colors' && (
                  <ColorPalette colors={currentProject.colorPalette} />
                )}

                {activeTab === 'shopping' && (
                  <ShoppingCard items={currentProject.shopping} />
                )}

                {activeTab === 'report' && (
                  <DesignReport project={currentProject} />
                )}
              </div>
            </div>
          ) : (
            /* Cold Start placeholder (Fallback, should not occur because of useEffect default) */
            <div className="text-center py-20 text-slate-500 text-sm">
              Please choose a photo on the left to begin your renovation analysis.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
