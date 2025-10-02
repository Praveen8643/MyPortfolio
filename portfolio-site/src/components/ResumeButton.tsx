import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Download } from 'lucide-react';
import { useMagneticHover } from '../hooks/useMagneticHover';
import type { ResumeConfig } from '../types';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  showText?: boolean;
  config?: Partial<ResumeConfig>;
  onOpenModal?: () => void;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Reusable resume button component with multiple variants and sizes
 */
const ResumeButton: React.FC<ResumeButtonProps> = ({
  variant = 'primary',
  size = 'md',
  showIcon = true,
  showText = true,
  config,
  onOpenModal,
  className = '',
  children
}) => {
  const magneticRef = useMagneticHover({ strength: 0.3, range: 50 });

  const handleClick = () => {
    onOpenModal?.();
  };

  // Size configurations
  const sizeConfig = {
    sm: {
      padding: 'px-4 py-2',
      text: 'text-sm',
      icon: 16,
      spacing: 'space-x-1'
    },
    md: {
      padding: 'px-6 py-3',
      text: 'text-base',
      icon: 20,
      spacing: 'space-x-2'
    },
    lg: {
      padding: 'px-8 py-4',
      text: 'text-lg',
      icon: 24,
      spacing: 'space-x-3'
    }
  };

  // Variant configurations
  const variantConfig = {
    primary: {
      base: 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white',
      hover: 'hover:shadow-lg hover:shadow-cyan-500/25',
      before: 'group-hover:from-teal-500 group-hover:to-cyan-500'
    },
    secondary: {
      base: 'glass border border-cyan-500/50 text-cyan-400',
      hover: 'hover:bg-cyan-500/10 hover:border-cyan-400/70',
      before: 'group-hover:from-cyan-500/20 group-hover:to-teal-500/20'
    },
    ghost: {
      base: 'text-slate-300 hover:text-white',
      hover: 'hover:bg-white/10',
      before: 'group-hover:from-white/10 group-hover:to-white/5'
    }
  };

  const currentSize = sizeConfig[size];
  const currentVariant = variantConfig[variant];

  const buttonContent = (
    <>
      {showIcon && (
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="relative z-10"
        >
          <Eye size={currentSize.icon} />
        </motion.div>
      )}
      {showText && (
        <span className="relative z-10 font-semibold">
          {children || 'View Resume'}
        </span>
      )}
    </>
  );

  // Primary and secondary variants with glass morphism effects
  if (variant === 'primary' || variant === 'secondary') {
    return (
      <motion.button
        ref={magneticRef as React.RefObject<HTMLButtonElement>}
        onClick={handleClick}
        whileHover={{ 
          scale: 1.05,
          boxShadow: variant === 'primary' ? "0 0 30px rgba(20, 184, 166, 0.5)" : "0 0 20px rgba(20, 184, 166, 0.3)"
        }}
        whileTap={{ scale: 0.95 }}
        className={`
          group relative overflow-hidden rounded-full font-medium 
          transition-all duration-300 flex items-center justify-center
          ${currentSize.padding} ${currentSize.text} ${currentSize.spacing}
          ${currentVariant.base} ${currentVariant.hover}
          ${className}
        `}
      >
        {/* Animated background overlay */}
        <div className={`
          absolute inset-0 bg-gradient-to-r opacity-0 
          group-hover:opacity-100 transition-opacity duration-300
          ${currentVariant.before}
        `} />
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 -top-2 -left-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        
        {buttonContent}
      </motion.button>
    );
  }

  // Ghost variant (simpler styling)
  return (
    <motion.button
      ref={magneticRef as React.RefObject<HTMLButtonElement>}
      onClick={handleClick}
      whileHover={{ scale: 1.05, x: 5 }}
      whileTap={{ scale: 0.95 }}
      className={`
        group relative overflow-hidden rounded-lg font-medium 
        transition-all duration-300 flex items-center justify-center
        ${currentSize.padding} ${currentSize.text} ${currentSize.spacing}
        ${currentVariant.base} ${currentVariant.hover}
        ${className}
      `}
    >
      {buttonContent}
    </motion.button>
  );
};

export default ResumeButton;
