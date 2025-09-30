import { useEffect, useState } from 'react';

interface ParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  enabled?: boolean;
}

export const useParallaxScroll = (options: ParallaxOptions = {}) => {
  const {
    speed = 0.5,
    direction = 'up',
    enabled = true
  } = options;

  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollX = window.scrollX;

      let x = 0;
      let y = 0;

      switch (direction) {
        case 'up':
          y = scrollY * speed;
          break;
        case 'down':
          y = -scrollY * speed;
          break;
        case 'left':
          x = scrollX * speed;
          break;
        case 'right':
          x = -scrollX * speed;
          break;
      }

      setOffset({ x, y });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed, direction, enabled]);

  return offset;
};
