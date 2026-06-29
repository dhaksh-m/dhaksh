'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Database, Hammer, Info, HelpCircle } from 'lucide-react';
import { skillsData } from '../../data/skills';
import { Skill } from '../../types';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Glow from '../ui/Glow';

// Individual interactive word inside the 3D sphere
interface WordProps {
  skill: Skill;
  position: [number, number, number];
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
}

function Word({ skill, position, index, isSelected, onSelect }: WordProps) {
  const [hovered, setHovered] = useState(false);
  const color = isSelected ? '#9D86FF' : hovered ? '#7D52FD' : '#FFFFFF';

  // Toggle cursor style on hover
  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'default';
    }
    return () => {
      document.body.style.cursor = 'default';
    };
  }, [hovered]);

  return (
    <Text
      position={position}
      color={color}
      fontSize={0.32}
      fontWeight="bold"
      anchorX="center"
      anchorY="middle"
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      {skill.name}
    </Text>
  );
}

// Spherical distribution of the text elements
interface WordSphereProps {
  skills: Skill[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

function WordSphere({ skills, selectedIndex, onSelect }: WordSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const count = skills.length;
  const radius = 3.5;

  // Compute spherical coordinates using Fibonacci spiral
  const words = React.useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      temp.push({ position: [x, y, z] as [number, number, number], skill: skills[i] });
    }
    return temp;
  }, [skills, count]);

  // Subtle continuous rotation
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group ref={groupRef}>
      {words.map((item, index) => (
        <Word
          key={item.skill.name}
          skill={item.skill}
          position={item.position}
          index={index}
          isSelected={index === selectedIndex}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

export default function SkillsGlobe() {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Monitor responsive state and mount status
  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const selectedSkill = skillsData[selectedIndex];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'language': return <Code className="w-5 h-5 text-primary" />;
      case 'frontend': return <Server className="w-5 h-5 text-secondary" />;
      case 'backend': return <Server className="w-5 h-5 text-secondary" />;
      case 'database': return <Database className="w-5 h-5 text-green-400" />;
      default: return <Hammer className="w-5 h-5 text-amber-400" />;
    }
  };

  const getExperienceColor = (exp: string) => {
    switch (exp) {
      case 'Expert': return 'text-primary bg-primary/10 border-primary/20';
      case 'Advanced': return 'text-secondary bg-secondary/10 border-secondary/20';
      default: return 'text-muted bg-white/5 border-white/5';
    }
  };

  if (!mounted) {
    return (
      <Section id="skills" className="bg-background relative min-h-[500px]">
        <Container className="flex items-center justify-center">
          <div className="text-muted text-sm font-mono">Loading WebGL Canvas...</div>
        </Container>
      </Section>
    );
  }

  return (
    <Section id="skills" className="bg-background relative">
      {/* Ambient background lights */}
      <Glow variant="secondary" className="w-[500px] h-[500px] top-[10%] left-[-10%] opacity-15" />
      <Glow variant="primary" className="w-[450px] h-[450px] bottom-[10%] right-[-10%] opacity-10" />

      <Container>
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-primary font-semibold">
            Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Skills Visualizer
          </h2>
          <p className="text-muted text-sm sm:text-base mt-2 max-w-md">
            {isMobile 
              ? 'Swipe through the technology cards to see details.' 
              : 'Interactive 3D Sphere. Drag to rotate and select any node to view metrics.'}
          </p>
        </div>

        {isMobile ? (
          /* Mobile dedicated: Swipeable touch-friendly carousel */
          <div className="w-full flex flex-col gap-6 relative select-none">
            {/* Horizontal scroll container with snap-align */}
            <div 
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory py-4 px-2 scrollbar-none"
              style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
              onScroll={() => {
                if (carouselRef.current) {
                  const width = carouselRef.current.clientWidth;
                  const scrollLeft = carouselRef.current.scrollLeft;
                  const activeIdx = Math.round(scrollLeft / (width - 16));
                  if (activeIdx >= 0 && activeIdx < skillsData.length && activeIdx !== selectedIndex) {
                    setSelectedIndex(activeIdx);
                  }
                }
              }}
            >
              {skillsData.map((skill, idx) => (
                <div 
                  key={`mobile-${skill.name}`}
                  className="w-full min-w-[280px] max-w-[340px] snap-center shrink-0"
                >
                  <Card className={`h-full min-h-[250px] flex flex-col border transition-colors ${
                    idx === selectedIndex ? 'border-primary/40 bg-surface/50' : 'border-white/5 bg-surface/20'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        {getCategoryIcon(skill.category)}
                        <span className="text-lg font-bold text-white">{skill.name}</span>
                      </div>
                      <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${getExperienceColor(skill.experience)}`}>
                        {skill.experience}
                      </span>
                    </div>

                    <p className="text-xs text-muted leading-relaxed flex-grow">
                      {skill.description}
                    </p>

                    {skill.projects.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <span className="text-[10px] font-semibold text-white uppercase tracking-wider block mb-2">Used In:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {skill.projects.map(p => (
                            <span key={p} className="text-[9px] px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-secondary font-medium">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </Card>
                </div>
              ))}
            </div>

            {/* Pagination dots indicator */}
            <div className="flex justify-center gap-1.5 mt-2">
              {skillsData.map((_, idx) => (
                <button
                  key={`dot-${idx}`}
                  onClick={() => {
                    setSelectedIndex(idx);
                    if (carouselRef.current) {
                      const width = carouselRef.current.clientWidth;
                      carouselRef.current.scrollTo({
                        left: idx * (width - 16),
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === selectedIndex ? 'bg-primary w-5' : 'bg-white/10'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop layout: 3D Globe Canvas (Left) + Interactive Details Card (Right) */
          <div className="grid grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            {/* 3D WebGL Canvas */}
            <div className="col-span-7 h-[420px] relative glass-panel rounded-3xl overflow-hidden bg-surface/10 border border-white/5 shadow-inner">
              <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />
                
                <WordSphere 
                  skills={skillsData} 
                  selectedIndex={selectedIndex} 
                  onSelect={setSelectedIndex} 
                />
                
                <OrbitControls 
                  enableZoom={false} 
                  enablePan={false}
                  autoRotate={true}
                  autoRotateSpeed={0.5}
                />
              </Canvas>
              
              {/* Floating Orbit Help Indicator */}
              <div className="absolute bottom-4 left-4 text-[10px] text-muted/80 flex items-center gap-1 bg-background/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5 pointer-events-none">
                <Info className="w-3.5 h-3.5 text-primary" /> Drag to rotate the globe
              </div>
            </div>

            {/* Selected Skill Sheet Display */}
            <div className="col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="min-h-[300px] flex flex-col justify-between bg-surface/30 border border-primary/20 shadow-lg relative">
                    {/* Glowing effect inside card */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          {getCategoryIcon(selectedSkill.category)}
                          <h3 className="text-2xl font-bold text-white tracking-wide">{selectedSkill.name}</h3>
                        </div>
                        <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border shadow-sm ${getExperienceColor(selectedSkill.experience)}`}>
                          {selectedSkill.experience}
                        </span>
                      </div>

                      <p className="text-sm text-muted leading-relaxed mt-4">
                        {selectedSkill.description}
                      </p>
                    </div>

                    {selectedSkill.projects.length > 0 ? (
                      <div className="mt-8 pt-5 border-t border-white/5">
                        <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2.5">Related Projects:</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedSkill.projects.map(p => (
                            <span 
                              key={p} 
                              className="text-[10px] font-medium text-secondary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-8 pt-5 border-t border-white/5">
                        <span className="text-[10px] text-muted italic flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5" /> Used extensively in proprietary scripting and learning labs.
                        </span>
                      </div>
                    )}
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
