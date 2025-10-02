import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, RefreshCw, AlertCircle, FileText, Loader2 } from 'lucide-react';
import type { ResumeViewerProps } from '../types';
import { usePdfViewer } from '../hooks/useResumeModal';

/**
 * Advanced PDF viewer component with error handling and loading states
 */
const ResumeViewer: React.FC<ResumeViewerProps> = ({
  config,
  onError,
  onLoad,
  className = ''
}) => {
  const objectRef = useRef<HTMLObjectElement>(null);
  const [isObjectLoaded, setIsObjectLoaded] = useState(false);
  const { isLoading, hasError, errorMessage, handleLoad, handleError, reset } = usePdfViewer(config.url);

  // Handle PDF load success
  const handleObjectLoad = () => {
    setIsObjectLoaded(true);
    handleLoad();
    onLoad?.();
  };

  // Handle PDF load error
  const handleObjectError = () => {
    const error = new Error('Failed to load PDF. Your browser may not support PDF viewing.');
    handleError(error);
    onError?.(error);
  };

  // Reset state when URL changes
  useEffect(() => {
    reset();
    setIsObjectLoaded(false);
  }, [config.url, reset]);

  // Download handler
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = config.url;
    link.download = config.filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Retry handler
  const handleRetry = () => {
    reset();
    setIsObjectLoaded(false);
    // Force reload by updating the key
    if (objectRef.current) {
      const currentSrc = objectRef.current.data;
      objectRef.current.data = '';
      setTimeout(() => {
        if (objectRef.current) {
          objectRef.current.data = currentSrc;
        }
      }, 100);
    }
  };

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Loading State */}
      {isLoading && !isObjectLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center bg-slate-800/50 backdrop-blur-sm rounded-lg"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mx-auto mb-4"
            >
              <Loader2 size={48} className="text-cyan-400" />
            </motion.div>
            <p className="text-white text-lg font-medium">Loading Resume...</p>
            <p className="text-slate-400 text-sm mt-2">Please wait while we prepare your resume</p>
          </div>
        </motion.div>
      )}

      {/* Error State */}
      {hasError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-slate-800/90 backdrop-blur-sm rounded-lg"
        >
          <div className="text-center max-w-md px-6">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto mb-4"
            >
              <AlertCircle size={48} className="text-red-400" />
            </motion.div>
            <h3 className="text-white text-xl font-semibold mb-2">Unable to Display Resume</h3>
            <p className="text-slate-300 mb-4">{errorMessage}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button
                onClick={handleRetry}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <RefreshCw size={16} />
                <span>Retry</span>
              </motion.button>
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Download size={16} />
                <span>Download Instead</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

       {/* PDF Object */}
       <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: isObjectLoaded ? 1 : 0 }}
         transition={{ duration: 0.3 }}
         className="w-full h-full rounded-lg overflow-hidden bg-white"
       >
         <object
           ref={objectRef}
           data={`${config.url}#toolbar=1&navpanes=0&scrollbar=1&view=FitH&zoom=page-width&disableprint=1&disablesave=1`}
           type="application/pdf"
           className="w-full h-full border-0"
           onLoad={handleObjectLoad}
           onError={handleObjectError}
           aria-label={`PDF document: ${config.title}`}
           title={config.description}
         >
           {/* Fallback iframe for browsers that don't support PDF objects */}
           <iframe
             src={`${config.url}#toolbar=1&navpanes=0&scrollbar=1&view=FitH&zoom=page-width`}
             className="w-full h-full border-0 bg-white"
             title={config.description}
             onLoad={handleObjectLoad}
             onError={handleObjectError}
           />
           {/* Final fallback content */}
           <div className="flex flex-col items-center justify-center h-full bg-slate-800 text-center p-8">
             <FileText size={64} className="text-slate-400 mb-4" />
             <h3 className="text-white text-xl font-semibold mb-2">PDF Not Supported</h3>
             <p className="text-slate-300 mb-6 max-w-md">
               Your browser doesn't support embedded PDFs. You can download the resume to view it.
             </p>
             <motion.button
               onClick={handleDownload}
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
             >
               <Download size={20} />
               <span>Download Resume</span>
             </motion.button>
           </div>
        </object>
      </motion.div>

      {/* Download Button Overlay */}
      {!hasError && isObjectLoaded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-4 right-4"
        >
          <motion.button
            onClick={handleDownload}
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(20, 184, 166, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/20 hover:border-cyan-400/50 transition-all duration-300 group"
          >
            <Download size={16} className="group-hover:text-cyan-400 transition-colors duration-200" />
            <span className="text-sm font-medium">Download</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default ResumeViewer;
