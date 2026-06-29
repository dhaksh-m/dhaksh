import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: 't-works',
    role: 'Business Development Intern',
    company: 'T-Works Foundation',
    period: '2024 - Present',
    description: [
      'Facilitated startup onboarding and prototype project planning at India\'s largest hardware prototyping center.',
      'Conducted market research and industry outreach to promote state-of-the-art incubation capabilities.',
      'Collaborated with makers and engineering leads to streamline workshop safety and tool access procedures.'
    ],
    tags: ['Business Development', 'Market Research', 'Incubation Support', 'Hardware Prototyping']
  },
  {
    id: 'growezy',
    role: 'Operations & Customer Success Intern',
    company: 'Growezy',
    period: '2023 - 2024',
    description: [
      'Managed end-to-end user operations and automated order matching logic for high-frequency merchants.',
      'Identified software bugs reported by customers and successfully logged tickets directly with backend engineers.',
      'Drove customer success metrics upward by designing a responsive client support chat feedback flow.'
    ],
    tags: ['Operations', 'Customer Success', 'Troubleshooting', 'CRM Automation']
  },
  {
    id: 'btech',
    role: 'B.Tech Engineering Student',
    company: 'University Technical Education',
    period: '2022 - 2026',
    description: [
      'Pursing B.Tech in Engineering, specializing in building modern software and understanding low-level computing principles.',
      'Excelled in algorithms, data structures, database management systems, and web technologies coursework.',
      'Participated in university hackathons and built side projects (Intelligent File Organizer, Memory Lane).'
    ],
    tags: ['Data Structures', 'Web Development', 'Systems Engineering', 'Python']
  }
];
