'use client';

import React from 'react';
import Container from '../ui/Container';
import HeroImage from './HeroImage';
import HeroButtons from './HeroButtons';
import Glow from '../ui/Glow';
import { siteConfig } from '../../data/site';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="min-h-screen pt-28 pb-16 flex items-center relative overflow-hidden bg-background"
    >
      {/* Background ambient glowing spheres */}
      <Glow 
        variant="primary" 
        className="w-[500px] h-[500px] top-[10%] left-[-10%] opacity-15" 
      />
      <Glow 
        variant="secondary" 
        className="w-[450px] h-[450px] bottom-[15%] right-[-10%] opacity-10" 
      />

      {/* Decorative vertical lines / grid lines for structural design */}
      <div className="absolute inset-y-0 left-10 w-[1px] bg-white/[0.02] hidden md:block" />
      <div className="absolute inset-y-0 right-10 w-[1px] bg-white/[0.02] hidden md:block" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
            
            {/* Tagline / Subtitle */}
            <span className="text-xs uppercase font-mono tracking-widest text-secondary px-3 py-1 rounded-full bg-secondary/10 border border-secondary/15">
              {siteConfig.hero.subtitle}
            </span>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mt-2">
              Building software that <br className="hidden sm:inline" />
              <span className="text-glow bg-gradient-to-r from-primary via-secondary to-white bg-clip-text text-transparent">
                solves real-world
              </span>{' '}
              problems.
            </h1>

            {/* Subtext description */}
            <p className="text-muted text-base sm:text-lg max-w-lg mt-2 leading-relaxed">
              Hey, I&apos;m Dhaksh. I craft custom full-stack solutions, design rich 3D user experiences, and develop tools that matter. Explore my work below.
            </p>

            {/* Action buttons */}
            <HeroButtons />

          </div>

          {/* Hero Portrait Image */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <HeroImage />
          </div>

        </div>
      </Container>
    </section>
  );
}
