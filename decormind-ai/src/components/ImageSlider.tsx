'use client';

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import Image from 'next/image';

interface ImageSliderProps {
  original: string;
  redesigned: string;
}

export default function ImageSlider({ original, redesigned }: ImageSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100%
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none border border-white/10 shadow-2xl bg-dark-900 group"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Before Image (Original) - Right Side */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={original} 
          alt="Original Space" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-dark-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 border border-white/5 uppercase tracking-wide">
          Original Space
        </div>
      </div>

      {/* After Image (Redesigned) - Left Side (Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-75"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img 
          src={redesigned} 
          alt="Redesigned Concept" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-gold-500 text-dark-950 px-3 py-1.5 rounded-lg text-xs font-black border border-gold-400 uppercase tracking-wide shadow-gold-glow">
          Redesigned Concept
        </div>
      </div>

      {/* Divider Separator Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-gold-500 to-brand-500 cursor-ew-resize select-none pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Floating Handle Circle */}
        <div 
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-500 text-dark-950 border-[3px] border-dark-950 flex items-center justify-center cursor-ew-resize shadow-gold-glow hover:scale-110 active:scale-95 transition-transform select-none pointer-events-auto"
        >
          <ChevronsLeftRight className="w-5 h-5 stroke-[2.5]" />
        </div>
      </div>
      
      {/* Decorative Swipe Guide overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-dark-950/70 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-medium text-slate-400 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Drag slider to compare spaces
      </div>
    </div>
  );
}
