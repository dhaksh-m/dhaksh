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
    <Section id="experience" className="bg-background relative py-20">
      {/* Background ambient lighting */}
      <Glow 
        variant="primary" 
        className="w-[450px] h-[450px] bottom-[20%] left-[-10%] opacity-10" 
      />

      <Container>
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase font-mono tracking-widest text-secondary font-semibold">
            History
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-2">
            Experience Timeline
          </h2>
          <p className="text-muted text-sm sm:text-base mt-4 max-w-md">
            A chronological look at my professional internships and educational path.
          </p>
        </div>

        {/* Timeline container - UPDATED: max-w-6xl makes the whole structure wider and more centered */}
        <div ref={containerRef} className="relative max-w-6xl mx-auto mt-12">
          
          {/* Vertical scroll-track line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 pointer-events-none" />
          
          {/* Active colored filling track */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top pointer-events-none shadow-[0_0_10px_rgba(125,82,253,0.5)]" 
          />

          {/* Timeline Nodes - UPDATED: gap-20 creates more space for larger blocks */}
          <div className="flex flex-col gap-20 relative">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.id}
                  className="flex flex-col md:flex-row relative items-start md:items-center"
                >
                  {/* Outer circle marker */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_15px_rgba(125,82,253,0.4)]"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </motion.div>
                  </div>

                  {/* Left Column / Node Content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:order-2 md:pl-16 text-left'}`}>
                    
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                      {/* Card - UPDATED: added p-8 for larger block size and hover effect */}
                      <Card className="bg-surface/30 p-8 border-white/5 hover:border-primary/30 transition-all duration-300 group">
                        
                        {/* Period tag */}
                        <span className="text-xs font-mono font-semibold tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                          {item.period}
                        </span>

                        {/* Title - UPDATED: text-2xl for bigger block feel */}
                        <h3 className="text-2xl font-bold text-white mt-4 leading-tight group-hover:text-primary transition-colors">
                          {item.role}
                        </h3>
                        
                        {/* Company */}
                        <span className="text-sm font-semibold text-glow text-primary block mt-1">{item.company}</span>

                        {/* Description points - UPDATED: space-y-4 and text-sm for readability */}
                        <ul className={`mt-6 space-y-4 text-sm text-muted ${isEven ? 'md:list-none' : 'list-none'}`}>
                          {item.description.map((desc, i) => (
                            <li key={i} className="flex gap-3 items-start text-left">
                              <span className="text-primary mt-1.5 select-none text-lg">•</span>
                              <span className="leading-relaxed">{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tags - UPDATED: text size and spacing */}
                        <div className="flex flex-wrap gap-2 mt-8">
                          {item.tags.map((tag) => (
                            <span 
                              key={tag} 
                              className="text-[10px] font-mono text-muted px-2.5 py-1 rounded bg-white/5 border border-white/10 group-hover:border-primary/30 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </Card>
                    </motion.div>

                  </div>

                  {/* Spacer - Kept exactly as per your design */}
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
