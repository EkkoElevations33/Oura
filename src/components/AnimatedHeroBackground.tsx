import React, { useEffect, useState, useMemo } from 'react';
import CosmicNebulaAnimation from './animations/CosmicNebulaAnimation';
import MorphingGradients from './animations/MorphingGradients';
import StarfieldEffect from './animations/StarfieldEffect';

interface AnimatedHeroBackgroundProps {
  className?: string;
  animationType?: 'cosmic-nebula' | 'morphing-gradients' | 'starfield' | 'combined';
  colorScheme?: 'purple' | 'blue' | 'green' | 'custom';
  customColors?: string[];
  intensity?: 'subtle' | 'moderate' | 'intense';
  speed?: 'slow' | 'medium' | 'fast';
  interactive?: boolean;
  reducedMotion?: boolean;
}

const AnimatedHeroBackground: React.FC<AnimatedHeroBackgroundProps> = ({
  className = '',
  animationType = 'combined',
  colorScheme = 'purple',
  customColors,
  intensity = 'moderate',
  speed = 'medium',
  interactive = true,
  reducedMotion = false,
}) => {
  const [isClient, setIsClient] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Color palettes based on color scheme
  const colorPalettes = useMemo(() => ({
    neonPurple: [
      'rgba(184, 41, 247, 0.6)', // Neon purple
      'rgba(218, 47, 255, 0.5)', // Brighter purple
      'rgba(184, 41, 247, 0.4)', // Neon purple with more transparency
      'rgba(147, 51, 234, 0.5)', // Deep purple
      'rgba(236, 72, 153, 0.3)', // Pink
    ],
    purple: [
      'rgba(147, 51, 234, 0.6)', // Deep purple
      'rgba(168, 85, 247, 0.5)', // Medium purple
      'rgba(196, 181, 253, 0.4)', // Light purple
      'rgba(139, 92, 246, 0.5)', // Violet
      'rgba(236, 72, 153, 0.3)', // Pink
    ],
    blue: [
      'rgba(59, 130, 246, 0.6)', // Blue
      'rgba(37, 99, 235, 0.5)', // Dark blue
      'rgba(147, 197, 253, 0.4)', // Light blue
      'rgba(14, 165, 233, 0.5)', // Sky blue
      'rgba(34, 211, 238, 0.3)', // Cyan
    ],
    green: [
      'rgba(34, 197, 94, 0.6)', // Green
      'rgba(22, 163, 74, 0.5)', // Dark green
      'rgba(134, 239, 172, 0.4)', // Light green
      'rgba(16, 185, 129, 0.5)', // Emerald
      'rgba(52, 211, 153, 0.3)', // Teal
    ],
  }), []);
  
  // Determine active color palette
  const activeColors = useMemo(() => {
    if (colorScheme === 'neonPurple') {
      return colorPalettes.neonPurple;
    } else if (colorScheme === 'custom' && customColors && customColors.length > 0) {
      return customColors;
    }
    return colorPalettes[colorScheme];
  }, [colorScheme, customColors, colorPalettes]);
  
  // Check for reduced motion preference
  useEffect(() => {
    setIsClient(true);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches || reducedMotion);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches || reducedMotion);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [reducedMotion]);
  
  // Render cosmic rays
  const renderCosmicRays = () => {
    if (prefersReducedMotion) return null;
    
    // Create an array of cosmic rays at different angles
    return Array.from({ length: 3 }).map((_, index) => {
      const angle = index * 60;
      return (
        <div 
          key={`ray-${index}`}
          className="cosmic-ray"
          style={{ 
            '--ray-angle': angle,
            animationDelay: `${index * 4}s` 
          } as React.CSSProperties}
        />
      );
    });
  };
  
  // Only render on client side to avoid SSR issues
  if (!isClient) return null;
  
  return (
    <div className={`absolute inset-0 overflow-hidden z-0 ${className}`}>
      {/* Base dark background */}
      <div className="absolute inset-0 bg-background-dark" />
      
      {/* Animated background based on selected type */}
      {(animationType === 'cosmic-nebula' || animationType === 'combined') && (
        <CosmicNebulaAnimation 
          colorScheme="custom"
          customColors={activeColors}
          speed={speed}
          intensity={intensity}
          interactiveStrength={interactive ? 0.5 : 0}
          reducedMotion={prefersReducedMotion}
          priority={true}
          complexity={prefersReducedMotion ? 'low' : 'medium'}
        />
      )}
      
      {(animationType === 'morphing-gradients' || animationType === 'combined') && (
        <MorphingGradients 
          colorScheme="custom"
          customColors={activeColors}
          speed={speed}
          intensity={intensity}
          reducedMotion={prefersReducedMotion}
          priority={true}
        />
      )}
      
      {(animationType === 'starfield' || animationType === 'combined') && (
        <StarfieldEffect 
          starCount={prefersReducedMotion ? 100 : 200}
          speed={speed}
          interactive={interactive}
          reducedMotion={prefersReducedMotion}
          backgroundMask={animationType === 'combined'}
        />
      )}
      
      {/* Optional cosmic rays for added effect */}
      {animationType === 'combined' && renderCosmicRays()}
      
      {/* Gradient overlay for better text readability and depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-dark/30 via-transparent to-background-dark/70" />
      
      {/* Grid pattern for subtle texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.03)_1px,transparent_1px),linear-gradient(to_right,rgba(147,51,234,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
    </div>
  );
};

export default AnimatedHeroBackground;