export type Tab = 'home' | 'about' | 'expertise' | 'works' | 'credentials' | 'contact';
export type GrainLevel = 'low' | 'medium' | 'high';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  fullDescription: string;
  year: string;
  role: string;
  tech: string[];
  features: string[];
  metrics: { label: string; value: string }[];
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number; description: string }[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skillsCovered: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  highlight: string;
  description: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
