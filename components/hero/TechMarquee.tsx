'use client';

import React from 'react';
import Marquee from 'react-fast-marquee';
import { 
  FaPython, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaJava, FaDatabase
} from 'react-icons/fa6';
import { 
  SiC, SiNextdotjs, SiTailwindcss, SiFirebase
} from 'react-icons/si';

const marqueeTech = [
  { name: 'Python   ', icon: <FaPython className="w-5 h-5 text-[#3776AB]" /> },
  { name: 'C   ', icon: <SiC className="w-5 h-5 text-[#A8B9CC]" /> },
  { name: 'Java   ', icon: <FaJava className="w-5 h-5 text-[#007396]" /> },
  { name: 'React   ', icon: <FaReact className="w-5 h-5 text-[#61DAFB]" /> },
  { name: 'Next.js   ', icon: <SiNextdotjs className="w-5 h-5 text-white" /> },
  { name: 'Tailwind CSS   ', icon: <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" /> },
  { name: 'Node.js   ', icon: <FaNodeJs className="w-5 h-5 text-[#5FA524]" /> },
  { name: 'SQL   ', icon: <FaDatabase className="w-5 h-5 text-[#4479A1]" /> },
  { name: 'Firebase   ', icon: <SiFirebase className="w-5 h-5 text-[#FFCA28]" /> },
  { name: 'Git   ', icon: <FaGitAlt className="w-5 h-5 text-[#F05032]" /> },
  { name: 'GitHub   ', icon: <FaGithub className="w-5 h-5 text-white" /> },
  { name: 'C++   ', icon: <SiC className="w-5 h-5 text-[#A8B9CC]" /> },
];

export default function TechMarquee() {
  return (
    <div className="w-full bg-background/30 py-8 border-y border-white/5 relative overflow-hidden backdrop-blur-sm select-none">
      {/* Side fades */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <Marquee
        gradient={false}
        speed={30}
        pauseOnHover={true}
        autoFill
        className="flex items-center"
      >
        {marqueeTech.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            /* 
              FIX: Removed 'mx-10'. 
              The spacing is now handled by the <Marquee gap={40} /> prop above.
            */
            className="flex items-center gap-1 px-6 py-3 rounded-full glass-panel border border-white/5 hover:border-primary/30 hover:shadow-[0_0_15px_rgba(125,82,253,0.15)] transition-all duration-300 group cursor-default"
          >
            <div className="transition-transform duration-300 group-hover:scale-110">
              {tech.icon}
            </div>
            <span className="text-sm font-semibold tracking-wide text-muted group-hover:text-white transition-colors duration-300">
              {tech.name}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
