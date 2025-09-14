import React, { useEffect, useState, useRef, useMemo } from 'react';

interface SparkleEffectProps {
  containerRef: React.RefObject<HTMLElement>;
  active: boolean;
  count?: number;
  duration?: number;
  colors?: string[];
  size?: number;
  onComplete?: () => void;
}

const SparkleEffect: React.FC<SparkleEffectProps> = ({
  containerRef,
  active,
  count = 30,
  duration = 2,
  colors = ['#ffffff', '#ffd700', '#ffcc00', '#ffe066'],
  size = 6,
  onComplete,
}) => {
  const [sparkles, setSparkles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    delay: number;
    direction: number;
    speed: number;
    opacity: number;
  }>>([]);
  
  // Track if component is mounted to avoid state updates after unmount
  const isMountedRef = useRef(true);
  // Track animation completion
  const isCompletedRef = useRef(false);
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  
  // Randomize colors if only one color is provided
  const sparkleColors = useMemo(() => {
    return colors.length > 0 ? colors : ['#ffffff'];
  }, [colors]);
  
  // Generate sparkles when activated
  useEffect(() => {
    if (!active || !containerRef.current || isCompletedRef.current) return;
    
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    // Generate random sparkles
    const newSparkles = Array.from({ length: count }).map((_, i) => {
      // Random position within container
      return {
        id: Date.now() + i,
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        size: (size / 2) + Math.random() * size,
        color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
        delay: Math.random() * 0.5, // Random delay up to 0.5 seconds
        direction: Math.random() * Math.PI * 2, // Random direction in radians
        speed: 0.5 + Math.random() * 1.5, // Random speed
        opacity: 0.7 + Math.random() * 0.3, // Random opacity
      };
    });
    
    if (isMountedRef.current) {
      setSparkles(newSparkles);
      isCompletedRef.current = false;
    }
    
    // Set timeout for animation completion
    const timeout = setTimeout(() => {
      if (isMountedRef.current) {
        isCompletedRef.current = true;
        setSparkles([]);
        if (onComplete) onComplete();
      }
    }, (duration + 0.5) * 1000); // Duration plus max delay
    
    return () => clearTimeout(timeout);
  }, [active, containerRef, count, duration, size, sparkleColors, onComplete]);
  
  // Skip rendering if not active or animation completed
  if (!active || isCompletedRef.current || sparkles.length === 0) {
    return null;
  }
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="absolute transform-gpu sparkle-particle"
          style={{
            left: `${sparkle.x}px`,
            top: `${sparkle.y}px`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            background: `radial-gradient(circle, ${sparkle.color} 0%, transparent 70%)`,
            boxShadow: `0 0 ${sparkle.size/2}px ${sparkle.color}`,
            borderRadius: '50%',
            opacity: 0,
            animation: `
              sparkle-fade ${duration}s ease-out forwards ${sparkle.delay}s,
              sparkle-float ${duration}s ease-out forwards ${sparkle.delay}s
            `,
            willChange: 'transform, opacity'
          }}
          data-direction={sparkle.direction}
          data-speed={sparkle.speed}
        ></div>
      ))}
    </div>
  );
};

export default SparkleEffect;