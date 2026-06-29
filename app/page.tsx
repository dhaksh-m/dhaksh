'use client';

import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/hero/Hero';
import TechMarquee from '../components/hero/TechMarquee';
import About from '../components/about/About';
import SkillsGlobe from '../components/skills/SkillsGlobe';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import ProjectsSection from '../components/projects/ProjectsSection';
import ContactSection from '../components/contact/ContactSection';
import Footer from '../components/layout/Footer';
import ZyraChat from '../components/zyra/ZyraChat';

export default function Home() {
  return (
    <>
      {/* Sleek Floating Navbar */}
      <Navbar />

      {/* Main Core Layout Shell */}
      <main className="min-h-screen relative bg-background overflow-hidden selection:bg-primary/30 selection:text-white">
        
        {/* Floating Ambient Aura background glows */}
        <div className="absolute top-[5%] right-[10%] w-[350px] h-[350px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-[40%] left-[5%] w-[400px] h-[400px] rounded-full bg-secondary/8 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

        {/* Sections */}
        <Hero />
        <TechMarquee />
        <About />
        <SkillsGlobe />
        <ExperienceTimeline />
        <ProjectsSection />
        <ContactSection />
        
      </main>

      {/* Footer */}
      <Footer />

      {/* ZYRA AI Assistant Widget */}
      <ZyraChat />
    </>
  );
}