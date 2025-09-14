import React, { useState, useEffect, useRef } from 'react';

interface CustomCursorProps {
  size?: number;
  color?: string;
  opacity?: number;
  hoverScale?: number;
  glowColor?: string;
  dotSize?: number;
  dotColor?: string;
  trailCount?: number;
  trailDecay?: number;
  trailDelay?: number;
  enabled?: boolean;
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  size = 16,
  color = '#6B4CE6',
  opacity = 0.8,
  hoverScale = 1.5,
  glowColor = '#8A6FFF',
  dotSize = 4,
  dotColor = '#FFFFFF',
  trailCount = 8,
  trailDecay = 0.4,
  trailDelay = 0.03,
  enabled = false,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [trails, setTrails] = useState<{ id: number; x: number; y: number; opacity: number; size: number; }[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Track cursor position
  useEffect(() => {
    if (!enabled) {
      // If custom cursor is disabled, remove cursor-none class and return
      document.body.classList.remove('cursor-none');
      return;
    }
    
    const handleMouseMove = (e: MouseEvent) => {
      // Update cursor position
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Get current time for trail creation timing
      const currentTime = performance.now();
      const lastTrailTimeRef = useRef<number>(0);
      
      // Add trail particles if enabled and enough time has passed
      if (currentTime - lastTrailTimeRef.current > 30) {
        lastTrailTimeRef.current = currentTime;
        
        // Add new trail point
        setTrails(prev => {
          const newTrails = [
            {
              id: Date.now(),
              x: e.clientX,
              y: e.clientY,
              opacity: 0.7,
              size: size * (0.3 + Math.random() * 0.3),
            },
            ...prev
          ];
          
          // Limit trail count for performance
          return newTrails.slice(0, trailCount);
        });
      }
      
      // Show cursor after first movement
      if (!isVisible) setIsVisible(true);
    };
    
    // Add cursor-none class to body to hide default cursor
    document.body.classList.add('cursor-none');
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.closest('button') ||
        target.closest('a') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('interactive');
      
      setIsHovering(isInteractive);
    };
    
    // Handle mouse leaving the window
    const handleMouseLeave = () => setIsVisible(false);
    
    // Handle mouse entering the window
    const handleMouseEnter = () => setIsVisible(true);
    
    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOver);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      // Clean up event listeners
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOver);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      
      // Remove cursor-none class
      document.body.classList.remove('cursor-none');
      
      // Clear any pending timeouts
      if (trailTimeoutRef.current) clearTimeout(trailTimeoutRef.current);
    };
  }, [isVisible, trailCount, trailDelay, enabled, size]);
  
  // Fade out trails over time
  useEffect(() => {
    if (!enabled) return;
    
    const fadeTrails = () => {
      setTrails(prev => 
        prev.map(trail => ({
          ...trail,
          opacity: trail.opacity - (1 / (trailDecay * 60)),
          size: trail.size * 0.95,
        })).filter(trail => trail.opacity > 0)
      );
    };
    
    // Set up trail fading interval
    const trailInterval = setInterval(fadeTrails, 1000 / 60);
    
    // Clean up
    return () => clearInterval(trailInterval);
  }, [trailDecay, enabled]);
  
  // Check for device capabilities - don't show on touch devices
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
  useEffect(() => {
    // Detect touch capability
    const detectTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 ||
        (navigator as any).msMaxTouchPoints > 0
      );
    };
    
    detectTouch();
    
    // Also check on resize in case of device mode changes
    window.addEventListener('resize', detectTouch);
    
    return () => window.removeEventListener('resize', detectTouch);
  }, []);
  
  // Skip rendering on touch devices or when disabled
  if (isTouchDevice || !enabled) return null;
  
  // Skip rendering if user prefers reduced motion
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }
  
  // Calculate styling for the cursor
  const cursorStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: isHovering ? size * hoverScale : size,
    height: isHovering ? size * hoverScale : size,
    borderRadius: '50%',
    backgroundColor: color,
    opacity: isVisible ? opacity : 0,
    mixBlendMode: 'difference',
    pointerEvents: 'none',
    zIndex: 9999,
    transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    boxShadow: isHovering ? `0 0 10px ${glowColor}` : 'none',
    transformOrigin: 'center center',
  };
  
  // Calculate styling for the cursor dot
  const cursorDotStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: dotSize,
    height: dotSize,
    borderRadius: '50%',
    backgroundColor: dotColor,
    transform: 'translate(-50%, -50%)',
    zIndex: 1,
  };
  
  // Trail styles
  const getTrailStyle = (trail: { x: number; y: number; opacity: number; size: number; }) => ({
    position: 'fixed' as 'fixed',
    top: 0,
    left: 0,
    width: trail.size,
    height: trail.size,
    borderRadius: '50%',
    backgroundColor: color,
    opacity: trail.opacity * 0.6, // Slightly less visible than the main cursor
    pointerEvents: 'none' as 'none',
    transform: `translate(${trail.x}px, ${trail.y}px) translate(-50%, -50%)`,
    zIndex: 9998,
    mixBlendMode: 'difference' as 'difference',
  });

  return (
    <>
      {/* Main cursor */}
      <div ref={cursorRef} style={cursorStyle}>
        <div style={cursorDotStyle} />
      </div>
      
      {/* Trail particles */}
      {trails.map(trail => (
        <div 
          key={trail.id} 
          style={getTrailStyle(trail)} 
        />
      ))}
    </>
  );
};

export default CustomCursor;