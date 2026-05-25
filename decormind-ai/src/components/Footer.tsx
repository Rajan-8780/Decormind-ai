import Link from 'next/link';
import { Layers, Github, Globe, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-gold-600 to-brand-400 flex items-center justify-center">
                <Layers className="w-4 h-4 text-dark-950 stroke-[2.5]" />
              </div>
              <span className="title-font text-xl font-bold bg-gradient-to-r from-white via-gold-200 to-brand-300 bg-clip-text text-transparent">
                DecorMind<span className="text-gold-500">.ai</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              DecorMind AI is a professional AI interior architect designed to democratize premium interior design. Plan space layouts, budgets in INR, and color schemes in minutes.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="title-font text-white font-semibold text-sm uppercase tracking-wider mb-4">Design Studio</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/dashboard" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Room Redesign
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-slate-400 hover:text-white text-sm transition-colors">
                  AI Consultant Chat
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Design Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h3 className="title-font text-white font-semibold text-sm uppercase tracking-wider mb-4">Styles & Niches</h3>
            <ul className="space-y-2.5">
              <li>
                <span className="text-slate-400 text-sm">Scandinavian & Japandi</span>
              </li>
              <li>
                <span className="text-slate-400 text-sm">Traditional Indian</span>
              </li>
              <li>
                <span className="text-slate-400 text-sm">Smart Small-Apartments</span>
              </li>
              <li>
                <span className="text-slate-400 text-sm">Luxury Hotel Aesthetic</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} DecorMind AI. Made with <Heart className="w-3 h-3 inline text-red-500 fill-red-500" /> for smart homeowners.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="text-slate-500 text-xs hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-slate-500 text-xs hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-slate-500 text-xs hover:text-slate-400 transition-colors cursor-pointer">Contact Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
