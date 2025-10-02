import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2, Download } from 'lucide-react';
import type { ResumeModalProps } from '../types';
import ResumeViewer from './ResumeViewer';
import { useKeyboardNavigation } from '../hooks/useResumeModal';

/**
 * Advanced resume modal with glass morphism design and smooth animations
 */
const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  config,
  showDownloadButton = true,
  className = ''
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  // Use keyboard navigation hook
  useKeyboardNavigation(isOpen, onClose);

  // Handle click outside to close
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && event.target === modalRef.current) {
      onClose();
    }
  };

  // Handle maximize/minimize toggle
  const toggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };


  // Reset modal state when opened/closed
  useEffect(() => {
    if (isOpen) {
      setIsMaximized(false);
    }
  }, [isOpen]);

  // Modal variants for animation
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        damping: 25,
        stiffness: 300
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      rotateX: 15,
      transition: {
        duration: 0.2
      }
    }
  };

  const maximizedModalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      y: 20
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 200
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.15
      }
    }
  };

  const defaultConfig = {
    url: '/resume.pdf',
    filename: 'Swamy_Sitha_Ram_Vanapalli_Resume.pdf',
    title: 'Resume - Swamy Sitha Ram Vanapalli',
    description: 'Data Analyst | Jr. Data Scientist | AWS Certified - Professional Resume'
  };

  const finalConfig = { ...defaultConfig, ...config };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleBackdropClick}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div
                 ref={modalRef}
                 variants={isMaximized ? maximizedModalVariants : modalVariants}
                 initial="hidden"
                 animate="visible"
                 exit="exit"
                 className={`
                   relative w-full h-full max-w-6xl max-h-[90vh] 
                   ${isMaximized ? 'max-w-none max-h-none' : ''}
                   ${className}
                 `}
               >
              {/* Glass morphism container */}
              <div className="relative w-full h-full bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
                
                {/* Header */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="relative flex items-center justify-between p-4 bg-slate-800/50 border-b border-white/10"
                >
                  {/* Title */}
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <h2 className="text-white font-semibold ml-4">{finalConfig.title}</h2>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center space-x-2">
                    {/* Maximize/Minimize button */}
                    <motion.button
                      onClick={toggleMaximize}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                      title={isMaximized ? "Restore" : "Maximize"}
                    >
                      {isMaximized ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                    </motion.button>

                    {/* Close button */}
                    <motion.button
                      onClick={onClose}
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(239, 68, 68, 0.2)" }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-200"
                      title="Close"
                    >
                      <X size={18} />
                    </motion.button>
                  </div>
                </motion.div>

                 {/* Content */}
                 <motion.div
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.2 }}
                   className="relative h-[calc(100%-140px)] p-2 sm:p-4"
                 >
                   <ResumeViewer
                     config={finalConfig}
                     onError={(error) => {
                       console.error('Resume viewer error:', error);
                     }}
                     onLoad={() => {
                       console.log('Resume loaded successfully');
                     }}
                     className="h-full w-full"
                   />
                 </motion.div>

                {/* Footer with additional info */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-4 bg-slate-800/30 backdrop-blur-sm border-t border-white/10"
                >
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4">
                      <span>📄 PDF Document</span>
                      <span>•</span>
                      <span>Professional Resume</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      {showDownloadButton && (
                        <motion.a
                          href={finalConfig.url}
                          download={finalConfig.filename}
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
                        >
                          <Download size={14} />
                          <span>Download</span>
                        </motion.a>
                      )}
                      <span>Press ESC to close</span>
                    </div>
                  </div>
                </motion.div>

                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-green-500"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-cyan-500/5 to-teal-500/5 pointer-events-none"></div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
