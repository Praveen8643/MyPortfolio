import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { ResumeContextType, ResumeConfig, ResumeAction } from '../types';

// Default resume configuration
const DEFAULT_RESUME_CONFIG: ResumeConfig = {
  url: '/resume.pdf',
  filename: 'Swamy_Sitha_Ram_Vanapalli_Resume.pdf',
  title: 'Resume - Swamy Sitha Ram Vanapalli',
  description: 'Data Analyst | Jr. Data Scientist | AWS Certified - Professional Resume'
};

// Resume reducer for state management
const resumeReducer = (state: ResumeContextType, action: ResumeAction): ResumeContextType => {
  switch (action.type) {
    case 'OPEN_MODAL':
      return {
        ...state,
        isModalOpen: true,
        config: {
          ...DEFAULT_RESUME_CONFIG,
          ...action.payload
        }
      };
    case 'CLOSE_MODAL':
      return {
        ...state,
        isModalOpen: false
      };
    case 'SET_CONFIG':
      return {
        ...state,
        config: action.payload
      };
    default:
      return state;
  }
};

// Initial state
const initialState: ResumeContextType = {
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  config: DEFAULT_RESUME_CONFIG
};

// Create context
const ResumeContext = createContext<ResumeContextType>(initialState);

// Provider component
interface ResumeProviderProps {
  children: ReactNode;
}

export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  const openModal = (config?: Partial<ResumeConfig>) => {
    dispatch({ type: 'OPEN_MODAL', payload: config });
  };

  const closeModal = () => {
    dispatch({ type: 'CLOSE_MODAL' });
  };

  const value: ResumeContextType = {
    ...state,
    openModal,
    closeModal
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};

// Custom hook to use resume context
export const useResume = (): ResumeContextType => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

export default ResumeContext;
