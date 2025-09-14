import React, { useRef, useEffect, useState } from 'react';

interface StarfieldEffectProps {
  className?: string;
  starCount?: number;
  starSize?: number;
  depth?: number;
  speed?: 'slow' | 'medium' | 'fast';
  parallaxIntensity?: number; // 0.0 to 1.0, how much mouse movement affects parallax
  backgroundMask?: boolean; // When true, applies a mask effect to the starfield
  interactive?: boolean; // When true, stars respond to mouse movement
  reducedMotion?: boolean;
}

const StarfieldEffect: React.FC<StarfieldEffectProps> = ({
  className = '',
  starCount = 200,
  starSize = 2,
  depth = 3,
  speed = 'medium',
  parallaxIntensity = 0.3,
  backgroundMask = false,
  interactive = true,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stars, setStars] = useState<Array<{
    x: number;
    y: number;
    z: number;
    size: number;
    opacity: number;
    speed: number;
    hue: number;
  }>>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Get speed multiplier
  const getSpeedMultiplier = () => {
    switch (speed) {
      case 'slow': return 0.2;
      case 'fast': return 0.8;
      default: return 0.4;
    }
  };
  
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
  
  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return;
      
      const { width, height } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    };
    
    // Initialize dimensions
    updateDimensions();
    
    // Add resize listener
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);
  
  // Initialize stars when dimensions are available
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;
    
    const newStars = [];
    const speedMultiplier = getSpeedMultiplier();
    
    // Create stars
    for (let i = 0; i < starCount; i++) {
      // Star's z-position determines its "depth" in the scene
      const z = Math.random() * depth;
      
      newStars.push({
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        z,
        size: (starSize * (depth - z)) / depth, // Larger stars for "closer" ones
        opacity: 0.1 + (0.8 * (depth - z)) / depth, // More opaque for "closer" stars
        speed: 0.05 + (z / depth) * 0.2 * speedMultiplier, // Faster for "further" stars
        hue: Math.random() * 60 + 220, // Blue to purple hue range
      });
    }
    
    setStars(newStars);
  }, [dimensions, starCount, starSize, depth, speed]);
  
  // Handle mouse movement for interactive parallax
  useEffect(() => {
    if (!interactive) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate mouse position relative to center of container
      // Values will range from -0.5 to 0.5 for both x and y
      const x = ((e.clientX - rect.left) / rect.width) - 0.5;
      const y = ((e.clientY - rect.top) / rect.height) - 0.5;
      
      setMousePosition({ x, y });
    };
    
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [interactive, prefersReducedMotion]);
  
  // Animate stars
  useEffect(() => {
    if (prefersReducedMotion || stars.length === 0) return;
    
    let animationFrameId: number;
    
    const animate = () => {
      setStars(prevStars => {
        return prevStars.map(star => {
          // Move star based on its depth and speed
          let y = star.y + star.speed;
          
          // Reset star position when it goes out of bounds
          if (y > dimensions.height) {
            y = 0;
            return {
              ...star,
              y,
              x: Math.random() * dimensions.width,
            };
          }
          
          // Apply parallax effect based on mouse position and star depth
          const parallaxX = interactive ? mousePosition.x * parallaxIntensity * (depth - star.z) : 0;
          const parallaxY = interactive ? mousePosition.y * parallaxIntensity * (depth - star.z) : 0;
          
          return {
            ...star,
            y,
            // Apply subtle x-axis drift to create more natural motion
            x: (star.x + Math.sin(y * 0.01) * 0.5 + parallaxX) % dimensions.width,
            // Apply y-axis parallax
            visualY: y + parallaxY
          };
        });
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions, stars, interactive, mousePosition, 
      prefersReducedMotion, depth, parallaxIntensity]);
  
  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className} ${backgroundMask ? 'bg-gradient-to-b from-background-dark via-transparent to-background-dark/80' : ''}`}
      aria-hidden="true"
    >
      {stars.map((star, index) => (
        <div 
          key={index}
          className="absolute rounded-full"
          style={{
            left: `${star.x}px`,
            top: star.visualY !== undefined ? `${star.visualY}px` : `${star.y}px`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            backgroundColor: '#fff',
            boxShadow: `0 0 ${star.size * 2}px 0 hsla(${star.hue}, 80%, 80%, ${star.opacity})`,
            transition: prefersReducedMotion ? 'none' : 'transform 0.2s ease-out'
          }}
        />
      ))}
    </div>
  );
};

export default StarfieldEffect;