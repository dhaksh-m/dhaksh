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
  const sectionClass = 'relative overflow-hidden border-b border-border/50';
  const containerClass = 'py-20 md:py-28 lg:py-36';

  if (!animate) {
    return (
      <section
        id={id}
        className={twMerge(clsx(sectionClass, containerClass, className))}
      >
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={twMerge(clsx(sectionClass, className))}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={containerClass}
      >
        {children}
      </motion.div>
    </section>
  );
}
