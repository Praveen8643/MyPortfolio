import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TrailPoint {
  id: number;
  x: number;
  y: number;
  timestamp: number;
}

const CursorTrail: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trailPoints, setTrailPoints] = useState<TrailPoint[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const trailRef = useRef<HTMLDivElement>(null);
  const pointIdRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Add new trail point
      const newPoint: TrailPoint = {
        id: pointIdRef.current++,
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now()
      };

      setTrailPoints(prev => {
        const updated = [newPoint, ...prev].slice(0, 20); // Keep last 20 points
        return updated;
      });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Clean up old trail points
    const cleanupInterval = setInterval(() => {
      const now = Date.now();
      setTrailPoints(prev => 
        prev.filter(point => now - point.timestamp < 1000)
      );
    }, 100);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      clearInterval(cleanupInterval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={trailRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ mixBlendMode: 'difference' }}
    >
      {/* Main cursor */}
      <motion.div
        className="absolute w-4 h-4 bg-cyan-400 rounded-full"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Trail points */}
      {trailPoints.map((point, index) => {
        const opacity = (1 - index / trailPoints.length) * 0.6;
        const scale = (1 - index / trailPoints.length) * 0.5 + 0.3;

        return (
          <motion.div
            key={point.id}
            className="absolute bg-cyan-400 rounded-full"
            style={{
              left: point.x - 4,
              top: point.y - 4,
              width: 8,
              height: 8,
              opacity,
              scale,
            }}
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale, opacity }}
            transition={{ duration: 0.3 }}
          />
        );
      })}

      {/* Glow effect */}
      <motion.div
        className="absolute w-32 h-32 bg-cyan-400 rounded-full blur-xl"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
        }}
        animate={{
          scale: [0.5, 0.8, 0.5],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default CursorTrail;
