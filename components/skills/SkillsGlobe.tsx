'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useTexture, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Database, Hammer, Info } from 'lucide-react';
import { skillsData } from '../../data/skills';
import { Skill } from '../../types';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Glow from '../ui/Glow';

const LOGO_MAP: Record<string, string> = {
  'Python': '/logos/python.png',
  'React': '/logos/react.png',
  'Next.js': '/logos/nextjs.png',
  'Tailwind CSS': '/logos/tailwind.png',
  'Node.js': '/logos/node.png',
  'Java': '/logos/java.png',
  'C': '/logos/c.png',
  'SQL': '/logos/sql.png',
  'Firebase': '/logos/firebase.png',
  'Git': '/logos/git.png',
  'GitHub': '/logos/github.png',
  'cpp': '/logos/cpp.png',
};

// 1. FIXED DOTTED GLOBE (Uniform Distribution)
function DottedSphere() {
  const radius = 3.5;
  const dotCount = 800;

  const pointsArray = useMemo(() => {
    const positions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  return (
    <group>
      <points>
        <bufferGeometry 
          onUpdate={(self) => {
            self.setAttribute('position', new THREE.BufferAttribute(pointsArray, 3));
          }} 
        />
        <pointsMaterial 
          size={0.05} 
          color="#9D86FF" 
          transparent 
          opacity={0.4} 
          sizeAttenuation={true} 
        />
      </points>
      <Sphere args={[radius * 0.9, 32, 32]}>
        <meshBasicMaterial color="#9D86FF" transparent opacity={0.05} />
      </Sphere>
    </group>
  );
}

// 2. LOGO NODE using SPRITES (Always faces camera natively)
function LogoNode({ skill, position, index, isSelected, onSelect }: { skill: Skill, position: [number, number, number], index: number, isSelected: boolean, onSelect: (index: number) => void }) {
  const [hovered, setHovered] = useState(false);
  
  // Load the texture using drei's useTexture hook
  const texture = useTexture(LOGO_MAP[skill.name] || '/logos/default.png');
  
  const scale = isSelected ? 1.4 : hovered ? 1.2 : 1.0;

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'default';
  }, [hovered]);

  return (
    <sprite
      position={position}
      // Sprite scale is [width, height, depth]
      scale={[0.6 * scale, 0.6 * scale, 1]}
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
      {/* SpriteMaterial ensures the logo always faces the camera */}
      <spriteMaterial 
        attach="material" 
        map={texture} 
        transparent={true} 
        opacity={1}
      />
    </sprite>
  );
}

function WordSphere({ skills, selectedIndex, onSelect }: { skills: Skill[], selectedIndex: number, onSelect: (index: number) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const count = skills.length;
  const radius = 3.5;

  const nodes = useMemo(() => {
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

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((item, index) => (
        <LogoNode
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

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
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

  if (!mounted) return null;

  return (
    <Section id="skills" className="bg-background relative">
      <Glow variant="secondary" className="w-[500px] h-[500px] top-[10%] left-[-10%] opacity-15" />
      <Glow variant="primary" className="w-[450px] h-[450px] bottom-[10%] right-[-10%] opacity-10" />

      <Container>
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-primary font-semibold">Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">TECH STACK & SKILLS</h2>
          <p className="text-muted text-sm sm:text-base mt-2 max-w-md">
            {isMobile ? 'Swipe through the technology cards.' : 'Interactive 3D Logo Sphere. Drag to rotate and select a logo.'}
          </p>
        </div>

        {isMobile ? (
          <div className="w-full flex flex-col gap-6 relative">
             <div className="flex gap-4 overflow-x-auto py-4 px-2 scrollbar-none">
               {skillsData.map((skill, idx) => (
                 <Card key={idx} className="min-w-[280px] p-4 border border-white/10 bg-surface/20">
                    <div className="flex items-center gap-3 mb-2">
                      {getCategoryIcon(skill.category)}
                      <span className="text-lg font-bold text-white">{skill.name}</span>
                    </div>
                    <p className="text-sm text-muted">{skill.description}</p>
                 </Card>
               ))}
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            <div className="col-span-7 h-[420px] relative glass-panel rounded-3xl overflow-hidden bg-surface/10 border border-white/5 shadow-inner">
              <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />
                <DottedSphere />
                <WordSphere skills={skillsData} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
              </Canvas>
              <div className="absolute bottom-4 left-4 text-[10px] text-muted/80 flex items-center gap-1 bg-background/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5 pointer-events-none">
                <Info className="w-3.5 h-3.5 text-primary" /> Drag to rotate the globe

              </div>
            </div>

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
                      <p className="text-sm text-muted leading-relaxed mt-4">{selectedSkill.description}</p>
                    </div>
                    <div className="mt-8 pt-5 border-t border-white/5">
                        <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2.5">Related Projects:</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedSkill.projects.map(p => (
                            <span key={p} className="text-[10px] font-medium text-secondary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">{p}</span>
                          ))}
                        </div>
                    </div>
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
