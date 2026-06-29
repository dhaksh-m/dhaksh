'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function Card({
  children,
  className,
  hoverEffect = true,
}: CardProps) {
  const CardContainer = hoverEffect ? motion.div : 'div';

  return (
    <CardContainer
      {...(hoverEffect ? {
        whileHover: { y: -5, transition: { duration: 0.2 } }
      } : {})}
      className={twMerge(
        clsx(
          'glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300',
          hoverEffect && 'hover:border-primary/30 hover:shadow-[0_15px_40px_-20px_rgba(125,82,253,0.3)]',
          className
        )
      )}
    >
      {/* Subtle top inner glow highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      {children}
    </CardContainer>
  );
}
