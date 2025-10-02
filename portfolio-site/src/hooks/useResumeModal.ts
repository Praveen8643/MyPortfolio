import { useState, useCallback, useEffect, useRef } from 'react';
import type { ResumeConfig, UseResumeReturn } from '../types';

interface UseResumeModalOptions {
  onOpen?: () => void;
  onClose?: () => void;
  onError?: (error: Error) => void;
  preventBodyScroll?: boolean;
}

/**
 * Advanced hook for managing resume modal state and interactions
 */
export const useResumeModal = (options: UseResumeModalOptions = {}): UseResumeReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<ResumeConfig>({
    url: '/resume.pdf',
    filename: 'Swamy_Sitha_Ram_Vanapalli_Resume.pdf',
    title: 'Resume - Swamy Sitha Ram Vanapalli',
    description: 'Data Analyst | Jr. Data Scientist | AWS Certified - Professional Resume'
  });

  const {
    onOpen,
    onClose,
    onError,
    preventBodyScroll = true
  } = options;

  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Handle body scroll prevention
  useEffect(() => {
    if (isOpen && preventBodyScroll) {
      // Store the currently focused element
      previousActiveElement.current = document.activeElement as HTMLElement;
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
      
      return () => {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        
        // Restore focus to the previously focused element
        if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
      };
    }
  }, [isOpen, preventBodyScroll]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeModal();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  // Handle click outside
  const handleBackdropClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && event.target === modalRef.current) {
      closeModal();
    }
  }, []);

  const openModal = useCallback((newConfig?: Partial<ResumeConfig>) => {
    try {
      if (newConfig) {
        setConfig(prev => ({ ...prev, ...newConfig }));
      }
      setIsOpen(true);
      onOpen?.();
    } catch (error) {
      onError?.(error as Error);
    }
  }, [onOpen, onError]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    onClose?.();
  }, [onClose]);

  return {
    isOpen,
    openModal,
    closeModal,
    config
  };
};

/**
 * Hook for managing PDF loading states and errors
 */
export const usePdfViewer = (url: string) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleLoad = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
    setErrorMessage('');
  }, []);

  const handleError = useCallback((error: Error) => {
    setIsLoading(false);
    setHasError(true);
    setErrorMessage(error.message || 'Failed to load PDF');
  }, []);

  const reset = useCallback(() => {
    setIsLoading(true);
    setHasError(false);
    setErrorMessage('');
  }, []);

  return {
    isLoading,
    hasError,
    errorMessage,
    handleLoad,
    handleError,
    reset
  };
};

/**
 * Hook for keyboard navigation in the resume modal
 */
export const useKeyboardNavigation = (isOpen: boolean, onClose: () => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return;

      switch (event.key) {
        case 'Escape':
          onClose();
          break;
        case 'Tab':
          // Prevent tab from going outside modal
          event.preventDefault();
          break;
        default:
          break;
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);
};
