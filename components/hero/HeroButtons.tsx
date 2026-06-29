'use client';

import React from 'react';
import Button from '../ui/Button';
import { ArrowRight, MessageSquare } from 'lucide-react';

export default function HeroButtons() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-8 w-full">
      <Button
        variant="primary"
        onClick={() => handleScroll('projects')}
        className="w-full sm:w-auto flex items-center gap-2 group"
      >
        View Projects
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Button>
      
      <Button
        variant="secondary"
        onClick={() => handleScroll('contact')}
        className="w-full sm:w-auto flex items-center gap-2"
      >
        Contact Me
        <MessageSquare className="w-4 h-4" />
      </Button>
    </div>
  );
}
