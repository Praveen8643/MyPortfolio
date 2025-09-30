import { useRef, useEffect } from 'react';

interface MagneticHoverOptions {
  strength?: number;
  range?: number;
  damping?: number;
  enabled?: boolean;
}

export const useMagneticHover = (options: MagneticHoverOptions = {}) => {
  const {
    strength = 0.3,
    range = 50,
    damping = 0.8,
    enabled = true
  } = options;

  const elementRef = useRef<HTMLElement | null>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!enabled || !elementRef.current) return;

    const element = elementRef.current;
    let isHovered = false;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseEnter = () => {
      isHovered = true;
    };

    const handleMouseLeave = () => {
      isHovered = false;
      targetX = 0;
      targetY = 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovered) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const maxDistance = range;

      if (distance < maxDistance) {
        const force = (maxDistance - distance) / maxDistance;
        targetX = deltaX * strength * force;
        targetY = deltaY * strength * force;
      } else {
        targetX = 0;
        targetY = 0;
      }
    };

    const animate = () => {
      currentX += (targetX - currentX) * damping;
      currentY += (targetY - currentY) * damping;

      element.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove);

    const startAnimation = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation loop
    startAnimation();

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      // Reset transform
      element.style.transform = 'translate3d(0, 0, 0)';
    };
  }, [strength, range, damping, enabled]);

  return elementRef;
};
