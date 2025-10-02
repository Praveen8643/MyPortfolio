/**
 * Resume Module - Comprehensive resume viewing solution
 * 
 * This module provides a complete, modular solution for viewing resumes
 * with advanced features like PDF viewing, modal management, and state handling.
 */

// Main components
export { default as ResumeModal } from '../ResumeModal';
export { default as ResumeViewer } from '../ResumeViewer';
export { default as ResumeButton } from '../ResumeButton';

// Context and hooks
export { ResumeProvider, useResume } from '../../contexts/ResumeContext';
export { 
  useResumeModal, 
  usePdfViewer, 
  useKeyboardNavigation 
} from '../../hooks/useResumeModal';

// Types
export type {
  ResumeConfig,
  ResumeModalProps,
  ResumeViewerProps,
  ResumeContextType,
  ResumeAction,
  UseResumeReturn
} from '../../types';

// Default configuration
export const DEFAULT_RESUME_CONFIG = {
  url: '/resume.pdf',
  filename: 'Swamy_Sitha_Ram_Vanapalli_Resume.pdf',
  title: 'Resume - Swamy Sitha Ram Vanapalli',
  description: 'Data Analyst | Jr. Data Scientist | AWS Certified - Professional Resume'
} as const;
