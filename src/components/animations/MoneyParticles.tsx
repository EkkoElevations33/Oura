import React, { useEffect, useRef, useState } from 'react';

interface MoneyParticlesProps {
  containerRef: React.RefObject<HTMLElement>;
  active: boolean;
  count?: number;
  duration?: number;
  onComplete?: () => void;
}

// Dollar signs and other money symbols to use
const MONEY_SYMBOLS = ['$', '💰', '💵', '💎', '$', '$', '$', '$'];

const MoneyParticles: React.FC<MoneyParticlesProps> = ({
  containerRef,
  active,
  count = 20,
  duration = 2.5,
  onComplete,
}) => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    symbol: string;
    x: number;
    y: number;
    size: number;
    rotation: number;
    xVelocity: number;
    yVelocity: number;
    delay: number;
    color: string;
    brightness: number;
  }>>([]);
  
  // Track whether the effect is completed
  const isCompletedRef = useRef(false);
  
  // Generate particles when activated
  useEffect(() => {
    if (!active || !containerRef.current) return;
    
    // Get container dimensions for positioning
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    // Container center position (for emitting particles from center)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Generate random particles
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2; // Random angle in radians
      const force = 5 + Math.random() * 20; // Random force magnitude
      const symbol = MONEY_SYMBOLS[Math.floor(Math.random() * MONEY_SYMBOLS.length)];
      
      // Generate money colors (green to gold gradient)
      const colorValue = Math.floor(Math.random() * 60);
      const colors = [
        `hsl(${120 + colorValue}, 80%, 50%)`, // Green to yellowish-green
        `hsl(${50 + colorValue}, 100%, 60%)`,  // Gold/yellow
      ];
      
      return {
        id: i,
        symbol,
        x: centerX,
        y: centerY,
        size: 20 + Math.random() * 20,
        rotation: Math.random() * 360,
        xVelocity: Math.cos(angle) * force,
        yVelocity: Math.sin(angle) * force - 10, // Extra upward boost
        delay: i * 30, // Stagger the particles
        color: colors[Math.floor(Math.random() * colors.length)],
        brightness: 1 + Math.random() * 0.5
      };
    });
    
    setParticles(newParticles);
    isCompletedRef.current = false;
    
    // Set up completion handler
    const timeout = setTimeout(() => {
      isCompletedRef.current = true;
      if (onComplete) onComplete();
      setParticles([]);
    }, duration * 1000 + count * 30); // Duration plus stagger delay
    
    return () => clearTimeout(timeout);
  }, [active, containerRef, count, duration, onComplete]);
  
  // Skip rendering if no particles or effect is completed
  if (!active || particles.length === 0 || isCompletedRef.current) {
    return null;
  }
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute transform-gpu money-particle flex items-center justify-center font-bold"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            fontSize: `${particle.size}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            color: particle.color,
            filter: `brightness(${particle.brightness})`,
            textShadow: '0 0 10px rgba(255, 255, 255, 0.7)',
            transform: `rotate(${particle.rotation}deg)`,
            animation: `
              money-particle-float ${duration}s ease-out ${particle.delay}ms forwards,
              money-particle-fade ${duration}s ease-out ${particle.delay}ms forwards
            `,
            animationDelay: `${particle.delay}ms`,
            opacity: 0,
          }}
          data-x-velocity={particle.xVelocity}
          data-y-velocity={particle.yVelocity}
        >
          {particle.symbol}
        </div>
      ))}
    </div>
  );
};

export default MoneyParticles;