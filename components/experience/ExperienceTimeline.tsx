'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Glow from '../ui/Glow';
import { experienceData } from '../../data/experience';

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook into the vertical scroll progress of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Section id="experience" className="bg-background relative">
      {/* Background ambient lighting */}
      <Glow 
        variant="primary" 
        className="w-[450px] h-[450px] bottom-[20%] left-[-10%] opacity-10" 
      />

      <Container>
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-secondary font-semibold">
            History
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Experience Timeline
          </h2>
          <p className="text-muted text-sm sm:text-base mt-2 max-w-md">
            A chronological look at my professional internships and educational path.
          </p>
        </div>

        {/* Timeline container */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto mt-8">
          
          {/* Vertical scroll-track line (Desktop: Centered, Mobile: Left) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 pointer-events-none" />
          
          {/* Active colored filling track */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top pointer-events-none shadow-[0_0_10px_rgba(125,82,253,0.5)]" 
          />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12 relative">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.id}
                  className="flex flex-col md:flex-row relative items-start md:items-center"
                >
                  {/* Outer circle marker (Desktop: Centered, Mobile: Left-aligned) */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_10px_rgba(125,82,253,0.3)]"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </motion.div>
                  </div>

                  {/* Left Column Spacer / Node Content (For desktop alternating layout) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12 text-left'}`}>
                    
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                      <Card className="bg-surface/30 hover:border-primary/20 transition-all duration-300">
                        {/* Period tag */}
                        <span className="text-[10px] font-mono font-semibold tracking-wider text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">
                          {item.period}
                        </span>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mt-3 leading-tight">{item.role}</h3>
                        
                        {/* Company */}
                        <span className="text-xs font-semibold text-glow text-primary">{item.company}</span>

                        {/* Description points */}
                        <ul className={`mt-4 space-y-2 text-xs text-muted ${isEven ? 'md:list-none' : 'list-none'}`}>
                          {item.description.map((desc, i) => (
                            <li key={i} className="flex gap-2 items-start text-left">
                              <span className="text-primary mt-1 select-none">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mt-5">
                          {item.tags.map((tag) => (
                            <span 
                              key={tag} 
                              className="text-[9px] font-mono text-muted px-2 py-0.5 rounded bg-white/5 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </Card>
                    </motion.div>

                  </div>

                  {/* Empty Right Column Spacer (For desktop alternating layout) */}
                  <div className="hidden md:block w-1/2" />

                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </Section>
  );
}
