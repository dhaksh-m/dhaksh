'use client';

import React from 'react';
import { Mail, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { socialsData } from '../../data/socials';
import { siteConfig } from '../../data/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const getIcon = (type: string) => {
    switch (type) {
      case 'github': return <FaGithub className="w-5 h-5" />;
      case 'linkedin': return <FaLinkedin className="w-5 h-5" />;
      case 'instagram': return <FaInstagram className="w-5 h-5" />;
      case 'email': return <Mail className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-background/50 backdrop-blur-md py-12 overflow-hidden">
      {/* Background glow detail */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-96 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-xl font-bold text-white tracking-wide">{siteConfig.logo}</span>
          <p className="text-xs text-muted mt-1">{siteConfig.tagline}</p>
        </div>

        {/* Social Icons list */}
        <div className="flex items-center gap-4">
          {socialsData.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 border border-white/5 text-muted hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all duration-300"
              title={social.name}
            >
              {getIcon(social.type)}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right">
          <p className="text-xs text-muted">
            &copy; {currentYear} {siteConfig.logo} All rights reserved.
          </p>
          <p className="text-[10px] text-muted/60 mt-0.5">
            Designed & Engineered with ❤️
          </p>
        </div>

      </div>
    </footer>
  );
}
