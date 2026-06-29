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

      </Container>
    </Section>
  );
}
