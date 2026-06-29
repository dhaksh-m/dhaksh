'use client';

import React from 'react';
import Image from 'next/image';
import Glow from '../ui/Glow';

export default function HeroImage() {
  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto flex items-center justify-center select-none">
      
      {/* Glow effect behind the image */}
      <Glow 
        variant="primary" 
        className="w-[300px] h-[300px] -top-10 -left-10 opacity-30 animate-pulse-slow" 
      />
      <Glow 
        variant="secondary" 
        className="w-[250px] h-[250px] -bottom-10 -right-10 opacity-20" 
      />

      {/* Floating abstract graphic elements in the background */}
      <div className="absolute inset-0 border border-white/5 rounded-3xl rotate-6 scale-95 pointer-events-none" />
      <div className="absolute inset-0 border border-primary/20 rounded-3xl -rotate-3 scale-100 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }} />

      {/* The main portrait image container */}
      <div className="relative w-[95%] h-[95%] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-[0_20px_50px_rgba(125,82,253,0.15)] flex items-center justify-center">
        <Image
          src="/images/portrait.png"
          alt="Dhaksh Portrait"
          width={400}
          height={400}
          priority
          className="object-cover w-full h-full scale-[1.02]"
        />

        {/* Inner shadow / gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Tech indicators floating around */}
      <div className="absolute -top-4 -right-4 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-[10px] font-mono text-secondary flex items-center gap-1.5 animate-float shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
        <span>Next.js 16</span>
      </div>

      <div className="absolute -bottom-4 -left-4 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-[10px] font-mono text-primary flex items-center gap-1.5 animate-float shadow-lg" style={{ animationDelay: '3s' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <span>React 19</span>
      </div>

    </div>
  );
}
