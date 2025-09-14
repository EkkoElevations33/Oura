import React, { useState, useEffect, useRef } from 'react';

interface FuturisticCursorProps {
  size?: number;
  glowColor?: string;
  trailEnabled?: boolean;
  trailCount?: number;
  trailFadeTime?: number;
  highPerformanceMode?: boolean;
}

const FuturisticCursor: React.FC<FuturisticCursorProps> = ({
  size = 32,
  glowColor = 'rgba(30, 144, 255, 0.8)',
  trailEnabled = true,
  trailCount = 20,
  trailFadeTime = 0.3,
  highPerformanceMode = false,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [trails, setTrails] = useState<Array<{
    id: number;
    x: number;
    y: number;
    opacity: number;
    size: number;
  }>>([]);
  
  const prevPositionRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastTimeRef = useRef<number>(0);
  const lastTrailTimeRef = useRef<number>(0);
  
  // Calculate cursor angle based on movement
  const calculateAngle = (currentX: number, currentY: number, prevX: number, prevY: number) => {
    const dx = currentX - prevX;
    const dy = currentY - prevY;
    return Math.atan2(dy, dx) * (180 / Math.PI);
  };
  
  // Calculate movement speed
  const calculateSpeed = (currentX: number, currentY: number, prevX: number, prevY: number) => {
    const dx = currentX - prevX;
    const dy = currentY - prevY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = performance.now();
      const deltaTime = currentTime - lastTimeRef.current;
      
      // Update position
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Calculate angle if moved enough
      if (Math.abs(e.clientX - prevPositionRef.current.x) > 1 || 
          Math.abs(e.clientY - prevPositionRef.current.y) > 1) {
        const newAngle = calculateAngle(
          e.clientX, e.clientY, 
          prevPositionRef.current.x, prevPositionRef.current.y
        );
        setAngle(newAngle);
        
        // Calculate speed for thruster effect
        const currentSpeed = calculateSpeed(
          e.clientX, e.clientY,
          prevPositionRef.current.x, prevPositionRef.current.y
        );
        setSpeed(currentSpeed);
        
        // Set moving state
        setIsMoving(true);
        
        // Reset timeout for returning to static state
        setTimeout(() => {
          setIsMoving(false);
          setSpeed(0);
        }, 100);
      }
      
      // Add trail particles if enabled and enough time has passed
      if (trailEnabled && currentTime - lastTrailTimeRef.current > (highPerformanceMode ? 50 : 30)) {
        lastTrailTimeRef.current = currentTime;
        addTrail(e.clientX, e.clientY);
      }
      
      // Update previous position
      prevPositionRef.current = { x: e.clientX, y: e.clientY };
      lastTimeRef.current = currentTime;
    };
    
    // Add trail based on current position
    const addTrail = (x: number, y: number) => {
      setTrails(prev => {
        const newTrails = [
          {
            id: Date.now(),
            x, 
            y,
            opacity: 0.7,
            size: size * (0.3 + Math.random() * 0.3),
          },
          ...prev
        ];
        
        // Limit trail count for performance
        return newTrails.slice(0, trailCount);
      });
    };
    
    // Fade out trails over time
    const fadeTrails = () => {
      setTrails(prev => 
        prev.map(trail => ({
          ...trail,
          opacity: trail.opacity - (1 / (trailFadeTime * 60)),
          size: trail.size * 0.95,
        })).filter(trail => trail.opacity > 0)
      );
    };
    
    // Set up trail fading interval
    const trailInterval = setInterval(fadeTrails, 1000 / 60);
    
    // Add event listener
    window.addEventListener('mousemove', handleMouseMove);
    
    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(trailInterval);
    };
  }, [size, trailEnabled, trailCount, trailFadeTime, highPerformanceMode]);
  
  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="futuristic-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        <div className="cursor-spaceship-container">
          <SpaceshipSvg 
            isMoving={isMoving} 
            speed={speed}
            glowColor={glowColor} 
          />
        </div>
      </div>
      
      {/* Trails */}
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            width: `${trail.size}px`,
            height: `${trail.size}px`,
            opacity: trail.opacity,
            background: `radial-gradient(circle, ${glowColor}, transparent 70%)`,
          }}
        />
      ))}
    </>
  );
};

// SVG for the spaceship cursor
const SpaceshipSvg: React.FC<{ isMoving: boolean; speed: number; glowColor: string }> = ({ 
  isMoving, 
  speed,
  glowColor 
}) => {
  // Calculate thruster intensity based on movement speed
  const thrusterIntensity = Math.min(speed / 10, 1);
  
  return (
    <svg 
      viewBox="0 0 32 32" 
      className="spaceship-svg"
      style={{
        filter: `drop-shadow(0 0 ${isMoving ? 4 : 2}px ${glowColor})`,
      }}
    >
      {/* Definitions for gradients and filters */}
      <defs>
        <linearGradient id="hull-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0e0e0" />
          <stop offset="50%" stopColor="#a0a0a0" />
          <stop offset="100%" stopColor="#c0c0c0" />
        </linearGradient>
        
        <linearGradient id="window-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        
        <radialGradient id="thruster-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </radialGradient>
        
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        
        <filter id="thruster-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Ship Body */}
      <path
        d="M16 4 L24 24 L16 28 L8 24 Z"
        fill="url(#hull-gradient)"
        className="ship-hull"
        stroke="#808080"
        strokeWidth="0.2"
        style={{
          transition: 'filter 0.2s ease',
          filter: isMoving ? 'brightness(1.3)' : 'brightness(1)',
        }}
      />
      
      {/* Ship Nose */}
      <path
        d="M12 6 Q16 1 20 6"
        fill="url(#hull-gradient)"
        className="ship-nose"
        stroke="#808080"
        strokeWidth="0.2"
      />
      
      {/* Wing Accents */}
      <path
        d="M16 16 L24 24 L22 25 L16 20 Z"
        fill="url(#window-gradient)"
        className="ship-accent"
        opacity="0.7"
      />
      <path
        d="M16 16 L8 24 L10 25 L16 20 Z"
        fill="url(#window-gradient)"
        className="ship-accent"
        opacity="0.7"
      />
      
      {/* Cockpit Window */}
      <circle
        cx="16"
        cy="12"
        r="2"
        fill="url(#window-gradient)"
        className="ship-window"
        stroke="#3b82f6"
        strokeWidth="0.2"
        opacity="0.9"
      />
      
      {/* Engine Glow */}
      <circle 
        cx="16"
        cy="25"
        r="2"
        fill="url(#thruster-gradient)"
        className="ship-engine"
        style={{
          opacity: isMoving ? 0.9 * thrusterIntensity + 0.1 : 0.3,
          animation: 'engine-pulse 1.5s ease-in-out infinite',
          filter: 'url(#thruster-glow)',
          transformOrigin: 'center',
          transform: `scale(${isMoving ? 1 + thrusterIntensity * 0.5 : 1})`,
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
      />
      
      {/* Thruster Flame - Only visible when moving */}
      <path
        d="M14 26 Q16 30 18 26"
        fill="url(#thruster-gradient)"
        className="ship-thruster"
        style={{
          opacity: isMoving ? 0.8 * thrusterIntensity : 0,
          filter: 'url(#thruster-glow)',
          transformOrigin: 'center top',
          transform: `scaleY(${isMoving ? 1 + thrusterIntensity : 0.5})`,
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
      />
      
      {/* Energy Field Around Ship - Pulses when moving */}
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="12"
        fill="none"
        stroke={glowColor}
        strokeWidth="0.5"
        className="ship-energy-field"
        style={{
          opacity: isMoving ? 0.4 : 0.1,
          transform: `scale(${isMoving ? 1.1 : 1})`,
          transition: 'transform 0.3s ease, opacity 0.3s ease',
        }}
      />
    </svg>
  );
};

export default FuturisticCursor;