import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface GlowProps {
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function Glow({ variant = 'primary', className }: GlowProps) {
  return (
    <div
      className={twMerge(
        clsx(
          'aurora-bg absolute pointer-events-none',
          variant === 'primary' ? 'aurora-primary' : 'aurora-secondary',
          className
        )
      )}
      style={{ mixBlendMode: 'plus-lighter' }}
    />
  );
}
