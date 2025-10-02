// Common types used across the portfolio

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  category: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  location: string;
  type: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  gpa: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}

export interface ContactInfo {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  link: string | null;
  color: string;
}

export interface SocialLink {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  url: string;
  color: string;
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type SubmitStatus = 'idle' | 'success' | 'error';

// Resume-related types
export interface ResumeConfig {
  url: string;
  filename: string;
  title: string;
  description: string;
}

export interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  config?: Partial<ResumeConfig>;
  showDownloadButton?: boolean;
  className?: string;
}

export interface ResumeViewerProps {
  config: ResumeConfig;
  onError?: (error: Error) => void;
  onLoad?: () => void;
  className?: string;
}

export interface ResumeContextType {
  isModalOpen: boolean;
  openModal: (config?: Partial<ResumeConfig>) => void;
  closeModal: () => void;
  config: ResumeConfig;
}

export type ResumeAction = 
  | { type: 'OPEN_MODAL'; payload?: Partial<ResumeConfig> }
  | { type: 'CLOSE_MODAL' }
  | { type: 'SET_CONFIG'; payload: ResumeConfig };

export interface UseResumeReturn {
  isOpen: boolean;
  openModal: (config?: Partial<ResumeConfig>) => void;
  closeModal: () => void;
  config: ResumeConfig;
}