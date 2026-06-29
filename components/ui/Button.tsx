'use client';

import React from 'react';
import { HTMLMotionProps, motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-[0_0_15px_rgba(125,82,253,0.4)] border border-primary/20',
    secondary: 'bg-surface text-secondary hover:text-white border border-secondary/20 hover:border-secondary/40 hover:bg-surface/90',
    glass: 'glass-panel text-white hover:bg-white/10 hover:border-white/20',
    outline: 'bg-transparent text-white border border-white/10 hover:border-white/30 hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {children}
    </motion.button>
  );
}
