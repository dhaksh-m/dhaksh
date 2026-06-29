'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  animate?: boolean;
}

export default function Section({
  children,
  id,
  className,
  animate = true,
}: SectionProps) {
  if (!animate) {
    return (
      <section
        id={id}
        className={twMerge(clsx('py-16 md:py-24 lg:py-32 relative overflow-hidden', className))}
      >
        {children}
      </section>
    );
  }

  return (
    <section id={id} className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={twMerge(clsx('py-16 md:py-24 lg:py-32', className))}
      >
        {children}
      </motion.div>
    </section>
  );
}
