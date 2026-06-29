'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Glow from '../ui/Glow';
import { siteConfig } from '../../data/site';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  return (
    <Section id="about" className="bg-background relative">
      {/* Background glow ambient element */}
      <Glow 
        variant="secondary" 
        className="w-[400px] h-[400px] top-[30%] right-[-10%] opacity-10" 
      />

      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Bio text (Left Column) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            <motion.span 
              variants={itemVariants}
              className="text-xs uppercase font-mono tracking-widest text-primary font-semibold"
            >
              Who I Am
            </motion.span>
            
            <motion.h2 
              variants={itemVariants}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {siteConfig.about.title}
            </motion.h2>

            <motion.p 
              variants={itemVariants}
              className="text-lg font-medium text-secondary/90 leading-relaxed mt-2"
            >
              {siteConfig.about.subtitle}
            </motion.p>

            <motion.p 
              variants={itemVariants}
              className="text-muted text-sm sm:text-base leading-relaxed mt-2"
            >
              {siteConfig.about.bio}
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="mt-4 p-5 rounded-2xl glass-panel border border-white/5 bg-surface/20"
            >
              <h3 className="text-sm font-semibold text-white mb-2">My Philosophy</h3>
              <p className="text-xs text-muted leading-relaxed">
                I believe that writing code is not just about making machines do things—it is about creating seamless, enjoyable interfaces that enhance how people live and interact daily. I aim to merge high-performance software with premium visual experiences.
              </p>
            </motion.div>

          </div>

          {/* Stats grid cards (Right Column) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:mt-12">
            
            {siteConfig.about.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className={index === 2 ? 'sm:col-span-2' : ''}
              >
                <Card className="flex flex-col justify-center items-center text-center p-8 bg-surface/30 border border-white/5 glass-panel-hover group">
                  <span className="text-4xl sm:text-5xl font-extrabold text-glow text-primary group-hover:text-secondary transition-colors duration-300">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted font-medium uppercase tracking-wider mt-3">
                    {stat.label}
                  </span>
                </Card>
              </motion.div>
            ))}

            {/* Extra brand block */}
            <motion.div variants={itemVariants} className="sm:col-span-2">
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/5 border border-primary/20 relative overflow-hidden flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">.  Open to Opportunities</h4>
                  <p className="text-xs text-muted mt-1">.   Looking for roles to solve real-world problems.</p>
                </div>
                <div className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </div>
              </Card>
            </motion.div>

          </div>

        </motion.div>
      </Container>
    </Section>
  );
}
