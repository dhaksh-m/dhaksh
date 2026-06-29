import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'memory-lane',
    title: 'Memory Lane',
    description: 'A beautiful digital scrapbooking and timeline platform to preserve and organize precious life moments.',
    longDescription: 'Memory Lane is a modern, interactive web application that allows users to capture, organize, and revisit their personal memories. Built with glassmorphic aesthetics, it supports text journal entries, image uploads, location tags, and chronological timelines with smooth navigation transitions.',
    tech: ['React', 'Next.js', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
    image: '/images/projects/memory_lane.jpg',
    github: 'https://github.com/dhaksh/memory-lane',
    demo: 'https://memory-lane-class-of-25-29.vercel.app/',
    featured: true,
  },
  {
    id: 'bus-tracking-system',
    title: 'Bus Tracking System',
    description: 'Real-time transit tracker offering precise GPS bus positions, route mapping, and ETA predictions.',
    longDescription: 'An enterprise-grade real-time vehicle monitoring platform built to improve commuter experience. The system aggregates real-time GPS signals from buses, renders live positions on a customized dark-themed map, predicts arrival times using speed history, and sends automated delay notifications.',
    tech: ['React', 'Node.js', 'SQL', 'Git', 'Tailwind CSS'],
    image: '/images/projects/bus_tracking.jpg',
    github: 'https://github.com/dhaksh/bus-tracker',
    demo: 'https://dhaksh-m.github.io/College-Bus-Tracking/',
    featured: true,
  },
  {
    id: 'intelligent-file-organizer',
    title: 'Intelligent File Organizer',
    description: 'An AI-powered desktop automation script that automatically categorizes cluttered files based on context and content.',
    longDescription: 'A smart python utility that monitors target directories and auto-arranges incoming files. Unlike standard extension-based organizers, it parses file content (metadata, code, or document text) using lightweight text-processing models to determine category folders (e.g., categorizing a text file on taxes into Finances rather than Documents).',
    tech: ['Python', 'Git', 'GitHub'],
    image: '/images/projects/file_organizer.jpg',
    github: 'https://github.com/dhaksh/intelligent-file-organizer',
    featured: true,
  },
];
