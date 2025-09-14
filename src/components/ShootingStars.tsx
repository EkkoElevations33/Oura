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
  color: string;
}

interface ShootingStarsProps {
  count?: number;
  interval?: number;
  maxStars?: number;
  className?: string;
  reducedMotion?: boolean;
  minSize?: number;
  maxSize?: number;
  minDuration?: number;
  maxDuration?: number;
}

const ShootingStars: React.FC<ShootingStarsProps> = ({
  count = 45, // Increased from 20 to 45 as requested
  interval = 3000,
  maxStars = 45,
  className = '',
  reducedMotion = false,
  minSize = 1,
  maxSize = 3,
  minDuration = 3,
  maxDuration = 8,
}) => {
  const [stars, setStars] = useState<Star[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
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
  
  // Generate a random set of stars
  const createShootingStars = () => {
    // Don't create stars if reduced motion is preferred
    if (prefersReducedMotion) return;
    
    const newStars: Star[] = [];
    
    for (let i = 0; i < count; i++) {
      // Random parameters for the star with improved randomness
      const size = minSize + Math.random() * (maxSize - minSize);
      const top = `${Math.random() * 70}%`; // Start from top 70% of screen
      const left = `${Math.random() * 100}%`;
      const duration = minDuration + Math.random() * (maxDuration - minDuration); // 3-8 second duration
      // Staggered delay for more natural appearance
      const delay = Math.random() * 0.5 * (i % 3 + 1); // Add staggered timing
      // Slightly randomize the angle for variety (-45° to -25°)
      const angle = -45 + (Math.random() * 20);
      const opacity = 0.7 + Math.random() * 0.3; // 0.7-1.0
      const trail = 20 + Math.random() * 40; // Trail length 20px-60px
      
      // Subtle color variation between white and slightly blue-white
      // Hex conversion from #F8F8FF to #FFFFFF
      const colorValue = Math.floor(Math.random() * 7) + 248; // 248-255
      const color = `rgb(${colorValue}, ${colorValue}, 255)`;
      
      newStars.push({
        id: Date.now() + i,
        top,
        left,
        size,
        duration,
        delay,
        angle,
        opacity,
        trail,
        color,
      });
    }
    
    // Combine with existing stars but limit total
    setStars(prev => [...prev, ...newStars].slice(-maxStars));
  };
  
  // Use requestAnimationFrame for smooth animation timing
  useEffect(() => {
    let lastTime = 0;
    let accumulatedTime = 0;
    
    const animate = (time: number) => {
      if (lastTime === 0) {
        lastTime = time;
      }
      
      const deltaTime = time - lastTime;
      lastTime = time;
      accumulatedTime += deltaTime;
      
      // Generate new stars at specified interval
      if (accumulatedTime > interval) {
        createShootingStars();
        accumulatedTime = 0;
      }
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    // Create initial stars
    createShootingStars();
    
    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [interval, prefersReducedMotion]);
  
  // Cleanup stars after they've completed their animation
  useEffect(() => {
    const cleanupStars = () => {
      const now = Date.now();
      setStars(prevStars => 
        prevStars.filter(star => {
          // Keep the star if it was created less than (duration + delay) ago
          return now - star.id < (star.duration + star.delay) * 1000 + 500; // Add small buffer
        })
      );
    };
    
    const cleanupInterval = setInterval(cleanupStars, 1000); // Check every second
    
    return () => clearInterval(cleanupInterval);
  }, []);
  
  // Don't render anything if reduced motion is preferred
  if (prefersReducedMotion) return null;
  
  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 overflow-hidden pointer-events-none z-10 ${className}`}
    >
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute shooting-star-container"
          style={{
            top: star.top,
            left: star.left,
            zIndex: 5
          }}
        >
          {/* Star head */}
          <div 
            className="absolute shooting-star"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              borderRadius: '50%',
              boxShadow: `0 0 ${star.size * 2}px ${star.color}, 0 0 ${star.size}px white`,
              opacity: 0, // Start invisible
              '--angle': `${star.angle}deg`,
              animation: `shooting-star ${star.duration}s linear ${star.delay}s 1 forwards`,
            } as React.CSSProperties}
          />
          
          {/* Star trail */}
          <div
            className="absolute shooting-star-trail"
            style={{
              top: '50%',
              width: `${star.trail}px`,
              height: '1.5px',
              background: `linear-gradient(90deg, ${star.color} 0%, transparent 100%)`,
              borderRadius: '4px',
              transformOrigin: 'left center',
              transform: `translateY(-50%) rotate(${star.angle}deg)`,
              opacity: 0, // Start invisible
              animation: `shooting-star ${star.duration}s linear ${star.delay}s 1 forwards`,
            }}
          />
          
          {/* Particle fragments that break off */}
          {Array.from({ length: 3 }).map((_, i) => {
            const particleAngle = star.angle + (Math.random() * 40 - 20);
            const particleDelay = star.delay + (star.duration * 0.2) + (i * 0.1);
            const particleDuration = star.duration * 0.3;
            
            return (
              <div
                key={`particle-${i}`}
                className="absolute shooting-star-particle"
                style={{
                  width: `${star.size * 0.6}px`,
                  height: `${star.size * 0.6}px`,
                  backgroundColor: star.color,
                  borderRadius: '50%',
                  boxShadow: `0 0 ${star.size}px ${star.color}`,
                  opacity: 0, // Start invisible
                  top: '50%',
                  left: '50%',
                  '--angle': `${particleAngle}deg`,
                  animation: `shooting-particle ${particleDuration}s ease-out ${particleDelay}s 1 forwards`,
                } as React.CSSProperties}
              />
            );
          })}
          
          {/* Add subtle glowing dust that lingers */}
          <div
            className="absolute shooting-star-dust"
            style={{
              width: `${star.size * 3}px`,
              height: `${star.size * 3}px`,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${star.color} 0%, transparent 70%)`,
              opacity: 0, // Start invisible
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: `star-dust ${star.duration * 1.5}s linear ${star.delay}s 1 forwards`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ShootingStars;