import React, { useRef, useEffect, useState, useMemo } from 'react';

interface MorphingGradientsProps {
  className?: string;
  speed?: 'slow' | 'medium' | 'fast';
  intensity?: 'subtle' | 'moderate' | 'intense';
  colorScheme?: 'purple' | 'blue' | 'green' | 'neonPurple' | 'custom';
  customColors?: string[];
  reducedMotion?: boolean;
  animationDelay?: number;
  priority?: boolean;
}

const MorphingGradients: React.FC<MorphingGradientsProps> = ({
  className = '',
  speed = 'medium',
  intensity = 'moderate',
  colorScheme = 'purple',
  customColors,
  reducedMotion = false,
  animationDelay = 0,
  priority = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(priority);
  
  // Colors for each scheme
  const colorPalettes = useMemo(() => ({
    purple: [
      'rgba(147, 51, 234, 0.3)', // Deep purple
      'rgba(79, 70, 229, 0.3)',  // Indigo
      'rgba(168, 85, 247, 0.25)', // Medium purple
      'rgba(236, 72, 153, 0.2)',  // Pink
    ],
    blue: [
      'rgba(37, 99, 235, 0.3)', // Deep blue
      'rgba(59, 130, 246, 0.25)', // Medium blue
      'rgba(147, 51, 234, 0.2)', // Purple
      'rgba(14, 165, 233, 0.25)', // Sky blue
    ],
    green: [
      'rgba(5, 150, 105, 0.3)', // Deep green
      'rgba(16, 185, 129, 0.25)', // Medium green
      'rgba(14, 165, 233, 0.2)', // Sky blue
      'rgba(139, 92, 246, 0.15)', // Purple
    ],
    neonPurple: [
      'rgba(138, 43, 226, 0.4)', // Blue violet
      'rgba(75, 0, 130, 0.35)',  // Indigo
      'rgba(147, 0, 211, 0.3)',  // Dark violet
      'rgba(255, 20, 147, 0.25)', // Deep pink
    ],
  }), []);
  
  // Determine active color palette
  const activeColors = useMemo(() => {
    if (colorScheme === 'custom' && customColors && customColors.length > 0) {
      return customColors;
    }
    return colorPalettes[colorScheme];
  }, [colorScheme, customColors, colorPalettes]);
  
  // Speed configuration
  const speedConfig = useMemo(() => {
    const configs = {
      slow: 15,
      medium: 10,
      fast: 5,
    };
    return configs[speed];
  }, [speed]);
  
  // Intensity configuration
  const intensityConfig = useMemo(() => {
    const configs = {
      subtle: { opacityMultiplier: 0.7, blurMultiplier: 0.8 },
      moderate: { opacityMultiplier: 1.0, blurMultiplier: 1.0 },
      intense: { opacityMultiplier: 1.3, blurMultiplier: 1.2 },
    };
    return configs[intensity];
  }, [intensity]);
  
  // Set up intersection observer to detect when the element is in view
  useEffect(() => {
    if (priority) return; // Skip if priority is true, as we already set isVisible
    
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      });
    }, options);
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => observer.disconnect();
  }, [priority]);
  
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
  
  // Generate random parameters for the gradient blobs
  const blobParams = useMemo(() => {
    if (!isVisible) return [];
    
    return activeColors.map((color, index) => {
      // Calculate absolute position based on container corner
      const corner = index % 4;
      const xPos = corner === 0 || corner === 2 ? '25%' : '75%'; // left or right
      const yPos = corner === 0 || corner === 3 ? '25%' : '75%'; // top or bottom
      
      // Calculate random sizes that won't be too small or too large
      const size = `${30 + Math.random() * 20}%`;
      
      // Calculate animation duration and delay
      const duration = `${speedConfig + (Math.random() * 5)}s`;
      const delay = `${index * 0.5}s`;
      
      // Calculate blur size based on intensity
      const blurSize = `${50 + 20 * intensityConfig.blurMultiplier}px`;
      
      // Calculate opacity based on intensity
      const opacity = (0.3 + (Math.random() * 0.3)) * intensityConfig.opacityMultiplier;
      
      return {
        color,
        top: yPos,
        left: xPos,
        size,
        duration,
        delay,
        blurSize,
        opacity: Math.min(opacity, 0.9), // Cap opacity at 0.9
      };
    });
  }, [isVisible, activeColors, speedConfig, intensityConfig]);
  
  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 1s ease-in-out' }}
      aria-hidden="true"
    >
      {isVisible && blobParams.map((blob, index) => (
        <div
          key={index}
          className={`absolute rounded-full ${prefersReducedMotion ? '' : 'morphing-gradient'}`}
          style={{
            backgroundColor: blob.color,
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            filter: `blur(${blob.blurSize})`,
            opacity: blob.opacity,
            // Only apply animation if reduced motion is not preferred
            animationDelay: prefersReducedMotion ? '0s' : `${parseFloat(blob.delay) + animationDelay}s`, 
            animationDuration: prefersReducedMotion ? '0s' : blob.duration,
            transform: prefersReducedMotion ? 'translate(0, 0)' : undefined,
          }}
        />
      ))}
    </div>
  );
};

export default MorphingGradients;