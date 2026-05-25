'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight, Paintbrush, Compass, IndianRupee, ShoppingBag, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import ImageSlider from '@/components/Navbar'; // Wait, let's import the actual ImageSlider from components
import SliderDemo from '@/components/ImageSlider';

export default function Home() {
  const features = [
    {
      icon: Paintbrush,
      title: 'Multimodal AI Analysis',
      desc: 'Upload any photo of a wall, corner, or empty space. Our AI analyzes dimensions, lighting, flaws, flooring, and ceiling opportunities deeply.'
    },
    {
      icon: Compass,
      title: 'Curated Architectural Styles',
      desc: 'Experiment with Scandinavian, Japandi, Modern Minimalist, Industrial, Luxury Hotel Aesthetic, or rich Indian Traditional themes instantly.'
    },
    {
      icon: IndianRupee,
      title: 'INR Budget Planning System',
      desc: 'Receive immediate modular pricing lists (Low, Medium, and Premium) tailored to Indian contracting rates for paint, wood, flooring, and decor.'
    },
    {
      icon: ShoppingBag,
      title: 'IKEA & Amazon Shopping Match',
      desc: 'Browse a tailored list of furniture, curtains, slats, and accent lighting complete with dimensions, low-maintenance materials, and buy links.'
    },
    {
      icon: MessageSquare,
      title: 'Room-Context Chat Expert',
      desc: 'Consult our AI Interior Assistant anytime. It retains the exact layout memory of your room to suggest cheap alternatives or colors.'
    },
    {
      icon: ShieldCheck,
      title: 'Renovation Roadmaps',
      desc: 'Follow a clean, structured, contractor-ready step-by-step roadmap designed to avoid cluttering and maximize natural daylight.'
    }
  ];

  const beforeImage = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop';
  const afterImage = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="relative overflow-hidden">
      {/* Decorative Grid overlays */}
      <div className="absolute inset-0 grid-bg z-0 pointer-events-none opacity-40"></div>
      
      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center space-y-8">
        {/* Top pill notification */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-slate-300 hover:border-gold-500/30 transition-all select-none">
          <Sparkles className="w-3.5 h-3.5 text-gold-500" />
          <span>Professional Architectural Planning — Now 100% Free</span>
        </div>

        {/* Major Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="title-font text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight">
            Redesign Your Home <br />
            <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-brand-400 bg-clip-text text-transparent">
              Intelligently with AI
            </span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed pt-2">
            No expensive architects needed. Upload a photo of any room or wall to obtain deep spatial analysis, curated design concepts, Indian-rate budgets, and visual makeovers instantly.
          </p>
        </div>

        {/* Action Button Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold bg-gradient-to-r from-gold-500 to-brand-500 hover:from-gold-600 hover:to-brand-600 text-dark-950 shadow-gold-glow flex items-center justify-center space-x-2 group active:scale-95 transition-all duration-300"
          >
            <span>Start Free Makeover</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/gallery"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center space-x-2 active:scale-95 transition-all duration-300"
          >
            <span>Browse Showcase</span>
          </Link>
        </div>
      </section>

      {/* Visual Live Demonstration comparisons */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-panel p-4 rounded-3xl border border-white/5 shadow-2xl relative">
          {/* Neon side accents */}
          <div className="absolute top-1/2 left-[-2px] -translate-y-1/2 w-[4px] h-32 bg-gold-500 rounded-full blur-[1px]"></div>
          <SliderDemo original={beforeImage} redesigned={afterImage} />
        </div>
      </section>

      {/* Feature Grids highlights */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-3 mb-16">
          <h2 className="title-font text-2xl sm:text-4xl font-black text-white">
            Everything You Need to Rebuild Smartly
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Tailored specifically for modern apartments, rental homes, and Indian middle-class budget renovators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl glass-panel glass-panel-hover border border-white/5 space-y-4 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="title-font text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works simple section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5 bg-gradient-to-b from-transparent via-white/1 to-transparent">
        <div className="text-center mb-12 space-y-2">
          <h2 className="title-font text-2xl sm:text-4xl font-black text-white">Simple 3-Step Transformation</h2>
          <p className="text-slate-400 text-xs">Transform any room in less than 2 minutes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3 p-4">
            <div className="w-10 h-10 rounded-full bg-gold-500 text-dark-950 font-black flex items-center justify-center mx-auto shadow-gold-glow">
              1
            </div>
            <h4 className="title-font font-bold text-white">Upload Room Image</h4>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              Take a high-quality photo using your mobile camera or drag-and-drop any layout, wall, or messy corner.
            </p>
          </div>

          <div className="space-y-3 p-4">
            <div className="w-10 h-10 rounded-full bg-gold-500 text-dark-950 font-black flex items-center justify-center mx-auto shadow-gold-glow">
              2
            </div>
            <h4 className="title-font font-bold text-white">Select Room & Style</h4>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              Specify your room category and select a style template. Our AI generates a custom visual concepts map instantly.
            </p>
          </div>

          <div className="space-y-3 p-4">
            <div className="w-10 h-10 rounded-full bg-gold-500 text-dark-950 font-black flex items-center justify-center mx-auto shadow-gold-glow">
              3
            </div>
            <h4 className="title-font font-bold text-white">Plan & Execute</h4>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              Examine detailed lists, copy matching color hex codes, check Low/Medium/Premium budgets, and print reports.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final section */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="p-8 sm:p-16 rounded-3xl bg-luxury-gradient border border-white/5 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 grid-bg opacity-30 z-0"></div>
          <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-64 h-64 bg-gold-500/10 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="relative z-10 space-y-6 max-w-xl mx-auto">
            <h2 className="title-font text-2xl sm:text-4xl font-black text-white leading-tight">
              Ready to Craft Your Dream Space?
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Join thousands of new home buyers, renters, and budget renovation lovers redesigning their space with premium Silicon Valley aesthetics.
            </p>
            <div className="pt-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-2xl text-sm font-bold bg-gradient-to-r from-gold-500 to-brand-500 hover:from-gold-600 hover:to-brand-600 text-dark-950 shadow-gold-glow group active:scale-95 transition-all duration-300"
              >
                <span>Enter Design Studio</span>
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
