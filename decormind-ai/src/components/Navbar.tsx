'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Menu, X, Layers, MessageSquare, Heart } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Design Studio', href: '/dashboard', icon: Sparkles },
    { name: 'AI Expert Chat', href: '/chat', icon: MessageSquare },
    { name: 'Saved Designs', href: '/gallery', icon: Heart },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-dark-950/80 backdrop-blur-md border-b border-white/5 py-4' 
        : 'bg-transparent border-b border-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-600 to-brand-400 flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition-transform duration-300">
                <Layers className="w-5 h-5 text-dark-950 stroke-[2.5]" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 animate-pulse border-2 border-dark-950"></div>
            </div>
            <span className="title-font text-2xl font-bold bg-gradient-to-r from-white via-gold-200 to-brand-300 bg-clip-text text-transparent">
              DecorMind<span className="text-gold-500 font-extrabold">.ai</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-400' : 'text-slate-400 group-hover:text-white'}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
            
            <Link
              href="/dashboard"
              className="ml-4 px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-gold-500 to-brand-500 hover:from-gold-600 hover:to-brand-600 text-dark-950 shadow-gold-glow hover:shadow-gold-glow/80 active:scale-95 transition-all duration-300 flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 stroke-[2.5]" />
              <span>Redesign Room</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-72 border-b border-white/5 bg-dark-950/95 backdrop-blur-lg' : 'max-h-0'
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3.5 mt-2 rounded-xl text-base font-bold bg-gradient-to-r from-gold-500 to-brand-500 text-dark-950"
          >
            <Sparkles className="w-5 h-5 stroke-[2.5]" />
            <span>Redesign Room</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
