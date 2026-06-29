'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/projects';
import ProjectCard from './ProjectCard';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Glow from '../ui/Glow';

export default function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <Section id="projects" className="bg-background relative">
      {/* Background spotlights */}
      <Glow 
        variant="primary" 
        className="w-[500px] h-[500px] top-[20%] right-[-10%] opacity-10" 
      />
      <Glow 
        variant="secondary" 
        className="w-[450px] h-[450px] bottom-[10%] left-[-10%] opacity-15" 
      />

      <Container>
        {/* Header Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-primary font-semibold">
            My Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Featured Projects
          </h2>
          <p className="text-muted text-sm sm:text-base mt-2 max-w-md">
            A curated selection of applications I have built, showcasing code quality and technical diversity.
          </p>
        </div>

        {/* Grid mapping */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project) => (
            <motion.div 
              key={project.id} 
              variants={cardVariants}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

{/* --- START OF VIEW MORE BAR --- */}
<div className="h-[50px] w-full"></div> 

<div className="flex justify-center">

  <a 
    href="https://github.com/dhaksh-m" 
    target="_blank" 
    rel="noopener noreferrer"
    className="group relative w-full max-w-5xl"
  >
    {/* Neon Glow Effect on Hover */}
    <div className="absolute -inset-1 bg-gradient-to-r from-primary/60 to-secondary/60 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
    
    {/* The Main Bar */}
    <div className="relative flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-surface/40 border border-white/10 backdrop-blur-md group-hover:border-primary/50 transition-all duration-300">
      <span className="text-white font-semibold tracking-wide group-hover:text-primary transition-colors">
        View more projects..
      </span>
      
      {/* Animated Arrow Icon */}
      <svg 
        className="w-5 h-5 text-muted group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </div>
  </a>
</div>
{/* --- END OF VIEW MORE BAR --- */}


      </Container>
    </Section>
  );
}
