import React, { useState, useEffect, useRef } from 'react';

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  angle: number;
  opacity: number;
  trail: number;
}

interface ShootingStarsProps {
  interval?: number; // in ms, how often new stars appear
  count?: number; // how many stars per interval
  maxStars?: number; // maximum number of stars visible at once
  className?: string;
  reducedMotion?: boolean;
}

const ShootingStars: React.FC<ShootingStarsProps> = ({
  interval = 3000, // default: every 3 seconds
  count = 1,
  maxStars = 10,
  className = '',
  reducedMotion = false,
}) => {
  const [stars, setStars] = useState<Star[]>([]);
  const nextIdRef = useRef(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches || reducedMotion);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches || reducedMotion);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [reducedMotion]);
  
  // Create new shooting stars at specified interval
  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const createShootingStars = () => {
      setStars(currentStars => {
        // Create new stars
        const newStars: Star[] = [];
        
        for (let i = 0; i < count; i++) {
          // Create random parameters for the star
          const size = 1 + Math.random() * 2;
          const top = `${Math.random() * 70}%`; // Start from top 70% of screen
          const left = `${Math.random() * 100}%`;
          const duration = 1 + Math.random() * 2; // 1-3 seconds
          const delay = Math.random() * 0.5; // Small random delay for variation
          const angle = -45 + (Math.random() * 20); // Random angle between -45 and -25 degrees
          const opacity = 0.7 + Math.random() * 0.3; // 0.7-1.0
          const trail = 20 + Math.random() * 40; // Trail length
          
          newStars.push({
            id: nextIdRef.current++,
            top,
            left,
            size,
            duration,
            delay,
            angle,
            opacity,
            trail
          });
        }
        
        // Combine with existing stars, but limit the total
        return [...currentStars, ...newStars].slice(-maxStars);
      });
    };
    
    // Create initial stars
    createShootingStars();
    
    // Set up interval for new stars
    const intervalId = window.setInterval(createShootingStars, interval);
    return () => window.clearInterval(intervalId);
  }, [count, interval, maxStars, prefersReducedMotion]);
  
  // Remove stars after they're done animating
  useEffect(() => {
    if (!stars.length) return;
    
    // For each star, set a timeout to remove it after its animation completes
    const timeouts = stars.map(star => {
      const timeout = window.setTimeout(() => {
        setStars(currentStars => currentStars.filter(s => s.id !== star.id));
      }, (star.duration + star.delay) * 1000 + 100); // Add a small buffer
      
      return timeout;
    });
    
    // Clean up timeouts
    return () => timeouts.forEach(timeout => window.clearTimeout(timeout));
  }, [stars]);
  
  // Don't render anything if reduced motion is preferred
  if (prefersReducedMotion) return null;
  
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.angle}deg)`,
            opacity: 0, // Start invisible
            animation: `shooting-star ${star.duration}s linear ${star.delay}s forwards`,
            zIndex: 1
          }}
        >
          {/* Star head */}
          <div 
            className="absolute"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              borderRadius: '50%',
              backgroundColor: 'white',
              boxShadow: `0 0 ${star.size * 3}px ${star.size}px rgba(255, 255, 255, ${star.opacity})`,
            }}
          />
          
          {/* Star tail */}
          <div
            className="absolute"
            style={{
              top: `${star.size / 2}px`,
              right: `${star.size}px`,
              width: `${star.trail}px`,
              height: '1px',
              background: `linear-gradient(to left, rgba(255,255,255,${star.opacity}), transparent)`,
              transformOrigin: 'right center'
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ShootingStars;