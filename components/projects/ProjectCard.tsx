'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderOpen } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { Project } from '../../types';
import Card from '../ui/Card';

interface ProjectCardProps {
  project: Project;
}

// Custom animated SVG mockup for Memory Lane
function MemoryLaneVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-transparent flex items-center justify-center relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:14px_24px]" />
      
      <svg className="w-4/5 h-4/5 z-10" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Timeline Path */}
        <motion.path
          d="M20 60 H180"
          stroke="rgba(125, 82, 253, 0.3)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <motion.path
          d="M20 60 H180"
          stroke="#7D52FD"
          strokeWidth="2"
          initial={{ strokeDasharray: "0 200" }}
          animate={{ strokeDasharray: "200 0" }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />

        {/* Timeline Node 1 */}
        <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <circle cx="50" cy="60" r="6" fill="#1C1630" stroke="#9D86FF" strokeWidth="2" />
          <rect x="25" y="15" width="50" height="30" rx="4" fill="rgba(28, 22, 48, 0.8)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="30" y1="23" x2="70" y2="23" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="30" y1="30" x2="60" y2="30" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="30" y1="37" x2="65" y2="37" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <path d="M50 45 V54" stroke="#9D86FF" strokeWidth="1" />
        </motion.g>

        {/* Timeline Node 2 */}
        <motion.g animate={{ y: [0, 4, 0] }} transition={{ duration: 4, delay: 2, repeat: Infinity }}>
          <circle cx="150" cy="60" r="6" fill="#1C1630" stroke="#7D52FD" strokeWidth="2" />
          <rect x="125" y="75" width="50" height="30" rx="4" fill="rgba(28, 22, 48, 0.8)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <circle cx="150" cy="90" r="6" fill="#7D52FD" fillOpacity="0.2" stroke="#7D52FD" strokeWidth="1" />
          <path d="M147 90 H153 M150 87 V93" stroke="#7D52FD" strokeWidth="1" />
          <path d="M150 66 V75" stroke="#7D52FD" strokeWidth="1" />
        </motion.g>
      </svg>
    </div>
  );
}

// Custom animated SVG mockup for Bus Tracking System
function BusTrackerVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-secondary/10 to-transparent flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      <svg className="w-4/5 h-4/5 z-10" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Map Grid Roads */}
        <path d="M10 20 H190 M10 60 H190 M10 100 H190 M40 10 V110 M100 10 V110 M160 10 V110" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
        
        {/* Bus path route */}
        <path d="M40 20 H100 V100 H160" stroke="rgba(157, 134, 255, 0.2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Bus position tracker dots */}
        <motion.circle
          cx="40" cy="20" r="3" fill="#9D86FF"
          animate={{
            cx: [40, 100, 100, 160],
            cy: [20, 20, 100, 100],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Bus icon overlay card */}
        <motion.g
          animate={{
            x: [0, 60, 60, 120],
            y: [0, 0, 80, 80]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <rect x="25" y="3" width="30" height="12" rx="3" fill="#9D86FF" />
          <text x="40" y="11" fill="#151022" fontSize="6" fontWeight="bold" textAnchor="middle">BUS-09</text>
          
          {/* Signal Pulse circles */}
          <circle cx="40" cy="9" r="8" stroke="#9D86FF" strokeWidth="1" opacity="0.3" className="animate-ping" style={{ transformOrigin: '40px 9px' }} />
        </motion.g>

        {/* Map Marker Pin */}
        <g>
          <path d="M160 90 C155 90 150 95 150 100 C150 108 160 115 160 115 C160 115 170 108 170 100 C170 95 165 90 160 90 Z" fill="#7D52FD" />
          <circle cx="160" cy="97" r="3" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}

// Custom animated SVG mockup for Intelligent File Organizer
function FileOrganizerVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-green-500/10 to-transparent flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px]" />
      
      <svg className="w-4/5 h-4/5 z-10" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Organizer Hub Box */}
        <rect x="75" y="45" width="50" height="30" rx="6" fill="#1C1630" stroke="#7D52FD" strokeWidth="1.5" />
        <text x="100" y="63" fill="#9D86FF" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">AUTO_SORT</text>
        <circle cx="100" cy="70" r="1.5" fill="#22C55E" className="animate-pulse" />

        {/* Categories folders */}
        {/* Folder 1: Code */}
        <g>
          <path d="M25 25 H45 L48 29 H65 V45 H25 Z" fill="#1C1630" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <text x="45" y="38" fill="#FFFFFF" fontSize="6" fontFamily="monospace" textAnchor="middle">&lt;/&gt; CODE</text>
        </g>

        {/* Folder 2: Docs */}
        <g>
          <path d="M135 25 H155 L158 29 H175 V45 H135 Z" fill="#1C1630" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <text x="155" y="38" fill="#FFFFFF" fontSize="6" fontFamily="monospace" textAnchor="middle">DOCUMENTS</text>
        </g>

        {/* Incoming Files flowing to sorting hub, then to folders */}
        <motion.g
          initial={{ x: 100, y: 110, opacity: 0 }}
          animate={{
            x: [100, 100, 45],
            y: [110, 60, 38],
            opacity: [0, 1, 1, 0],
            scale: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <rect x="-10" y="-12" width="20" height="24" rx="2" fill="#261D3C" stroke="#7D52FD" strokeWidth="1" />
          <line x1="-6" y1="-6" x2="6" y2="-6" stroke="#9D86FF" strokeWidth="1.5" />
          <line x1="-6" y1="-1" x2="3" y2="-1" stroke="#9D86FF" strokeWidth="1.5" />
          <line x1="-6" y1="4" x2="5" y2="4" stroke="#9D86FF" strokeWidth="1" />
        </motion.g>

        <motion.g
          initial={{ x: 100, y: 110, opacity: 0 }}
          animate={{
            x: [100, 100, 155],
            y: [110, 60, 38],
            opacity: [0, 1, 1, 0],
            scale: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 4,
            delay: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <rect x="-10" y="-12" width="20" height="24" rx="2" fill="#261D3C" stroke="#22C55E" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#22C55E" fillOpacity="0.3" stroke="#22C55E" strokeWidth="1" />
          <path d="M-4 6 H4" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        </motion.g>
      </svg>
    </div>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const renderVisual = () => {
    switch (project.id) {
      case 'memory-lane':
        return <MemoryLaneVisual />;
      case 'bus-tracking-system':
        return <BusTrackerVisual />;
      case 'intelligent-file-organizer':
        return <FileOrganizerVisual />;
      default:
        return (
          <div className="w-full h-full bg-surface/50 flex items-center justify-center">
            <FolderOpen className="w-12 h-12 text-primary/40" />
          </div>
        );
    }
  };

  return (
    <Card className="h-full flex flex-col p-0 overflow-hidden border border-white/5 bg-surface/20 hover:border-primary/20 transition-all duration-300">
      
      {/* Top Visual Box */}
      <div className="h-48 w-full border-b border-white/5 overflow-hidden relative group">
        {renderVisual()}
        {/* Glow overlay on hover */}
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content description Box */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Tech badge list */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span 
                key={t} 
                className="text-[9px] font-mono text-muted px-2 py-0.5 rounded bg-white/5 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white tracking-wide leading-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          {/* Short description */}
          <p className="text-xs text-muted leading-relaxed mt-2.5">
            {project.description}
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white font-medium transition-colors"
            >
              <FaGithub className="w-4 h-4" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-secondary font-semibold transition-colors ml-auto"
            >
              Live Demo <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

      </div>

    </Card>
  );
}
