export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'database' | 'tool';
  experience: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  description: string;
  projects: string[]; // names of related projects
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
}

export interface SocialLink {
  name: string;
  label: string;
  url: string;
  type: 'github' | 'linkedin' | 'instagram' | 'email' | 'form';
}

export interface NavigationItem {
  label: string;
  path: string;
}
