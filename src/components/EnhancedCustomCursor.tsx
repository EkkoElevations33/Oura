import React, { useState, useEffect, useRef, useCallback } from 'react';
import { calculateAngle, calculateSpeed } from '../utils/cursorUtils';

interface CursorTrail {
  id: number;
  x: number;
  y: number;
  opacity: number;
  size: number;
  timestamp: number;
}

interface EnhancedCustomCursorProps {
  size?: number;
  color?: string;
  trailCount?: number;
  trailDecay?: number;
  enabled?: boolean;
  className?: string;
}

const EnhancedCustomCursor: React.FC<EnhancedCustomCursorProps> = ({
  size = 20,
  color = '#6366F1',
  trailCount = 8,
  trailDecay = 0.15,
  enabled = true,
  className = ''
}) => {
  // Cursor state
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'link' | 'button' | 'image' | 'text'>('default');
  const [trails, setTrails] = useState<CursorTrail[]>([]);
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  
  // Performance refs
  const lastPositionRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | null>(null);
  const trailIdRef = useRef(0);
  const lastTrailTimeRef = useRef(0);
  
  // Device detection
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Detect touch devices and reduced motion preference
  useEffect(() => {
    // Touch device detection
    const detectTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
      );
    };
    
    // Reduced motion detection
    const detectReducedMotion = () => {
      setPrefersReducedMotion(
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    };
    
    detectTouch();
    detectReducedMotion();
    
    // Listen for changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', detectReducedMotion);
    
    return () => {
      mediaQuery.removeEventListener('change', detectReducedMotion);
    };
  }, []);
  
  // Don't render on touch devices or if disabled
  if (isTouchDevice || !enabled || prefersReducedMotion) {
    return null;
  }
  
  // Add trail particle
  const addTrail = useCallback((x: number, y: number, currentVelocity: { x: number; y: number }) => {
    const now = Date.now();
    
    // Only add trail if enough time has passed and cursor is moving
    if (now - lastTrailTimeRef.current > 16 && (Math.abs(currentVelocity.x) > 1 || Math.abs(currentVelocity.y) > 1)) {
      lastTrailTimeRef.current = now;
      
      const newTrail: CursorTrail = {
        id: trailIdRef.current++,
        x,
        y,
        opacity: 0.8,
        size: size * (0.3 + Math.random() * 0.4),
        timestamp: now
      };
      
      setTrails(prev => [...prev.slice(-(trailCount - 1)), newTrail]);
    }
  }, [size, trailCount]);
  
  // Update cursor position and velocity
  const updateCursor = useCallback((e: MouseEvent) => {
    const newPosition = { x: e.clientX, y: e.clientY };
    
    // Calculate velocity for trail effects
    const newVelocity = {
      x: newPosition.x - lastPositionRef.current.x,
      y: newPosition.y - lastPositionRef.current.y
    };
    
    setPosition(newPosition);
    setVelocity(newVelocity);
    
    // Add trail particle
    addTrail(newPosition.x, newPosition.y, newVelocity);
    
    // Update refs
    lastPositionRef.current = newPosition;
    
    // Show cursor if not visible
    if (!isVisible) {
      setIsVisible(true);
    }
  }, [isVisible, addTrail]);
  
  // Detect hover states
  const updateHoverState = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    
    // Check for different element types
    if (target.tagName === 'A' || target.closest('a')) {
      setHoverState('link');
    } else if (target.tagName === 'BUTTON' || target.closest('button') || target.getAttribute('role') === 'button') {
      setHoverState('button');
    } else if (target.tagName === 'IMG' || target.tagName === 'VIDEO' || target.closest('[role="img"]')) {
      setHoverState('image');
    } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      setHoverState('text');
    } else {
      setHoverState('default');
    }
  }, []);
  
  // Fade trails over time
  useEffect(() => {
    const fadeTrails = () => {
      setTrails(prev => {
        const now = Date.now();
        return prev
          .map(trail => ({
            ...trail,
            opacity: trail.opacity - trailDecay,
            size: trail.size * 0.98
          }))
          .filter(trail => trail.opacity > 0 && now - trail.timestamp < 1000);
      });
    };
    
    const interval = setInterval(fadeTrails, 16); // 60fps
    return () => clearInterval(interval);
  }, [trailDecay]);
  
  // Event listeners
  useEffect(() => {
    if (!enabled) return;
    
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Add event listeners
    const handleMouseMove = (e: MouseEvent) => {
      updateCursor(e);
      updateHoverState(e);
    };
    
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      // Restore default cursor
      document.body.style.cursor = '';
      
      // Remove event listeners
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      
      // Cancel animation frame
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enabled, updateCursor, updateHoverState]);
  
  // Get cursor style based on hover state
  const getCursorStyle = () => {
    const baseStyle = {
      position: 'fixed' as 'fixed',
      top: 0,
      left: 0,
      width: size,
      height: size,
      pointerEvents: 'none' as 'none',
      zIndex: 9999,
      transform: `translate(${position.x - size/2}px, ${position.y - size/2}px)`,
      opacity: isVisible ? 1 : 0,
      transition: prefersReducedMotion ? 'opacity 0.2s ease' : 'opacity 0.2s ease, transform 0.1s ease-out'
    };
    
    // Style variations based on hover state
    switch (hoverState) {
      case 'link':
        return {
          ...baseStyle,
          transform: `translate(${position.x - size/2}px, ${position.y - size/2}px) scale(1.5)`,
          mixBlendMode: 'difference' as 'difference'
        };
      case 'button':
        return {
          ...baseStyle,
          transform: `translate(${position.x - size/2}px, ${position.y - size/2}px) scale(1.3)`,
          filter: 'brightness(1.2)'
        };
      case 'image':
        return {
          ...baseStyle,
          transform: `translate(${position.x - size/2}px, ${position.y - size/2}px) scale(0.8)`,
          opacity: isVisible ? 0.7 : 0
        };
      case 'text':
        return {
          ...baseStyle,
          width: 2,
          height: size,
          borderRadius: 0
        };
      default:
        return baseStyle;
    }
  };
  
  // Get trail style
  const getTrailStyle = (trail: CursorTrail) => ({
    position: 'fixed' as 'fixed',
    top: 0,
    left: 0,
    width: trail.size,
    height: trail.size,
    borderRadius: '50%',
    backgroundColor: color,
    opacity: trail.opacity * 0.6,
    pointerEvents: 'none' as 'none',
    transform: `translate(${trail.x - trail.size/2}px, ${trail.y - trail.size/2}px)`,
    zIndex: 9998,
    mixBlendMode: 'difference' as 'difference'
  });
  
  return (
    <div className={`enhanced-cursor-system ${className}`}>
      {/* Main cursor */}
      <div 
        className={`enhanced-cursor enhanced-cursor-${hoverState}`}
        style={getCursorStyle()}
      >
        {/* Cursor core */}
        <div className="cursor-core">
          {hoverState === 'button' && (
            <div className="cursor-button-indicator">
              <div className="button-ripple"></div>
            </div>
          )}
          
          {hoverState === 'link' && (
            <div className="cursor-link-indicator">
              <div className="link-arrow">→</div>
            </div>
          )}
        </div>
        
        {/* Cursor glow */}
        <div className="cursor-glow" style={{ backgroundColor: color }}></div>
      </div>
      
      {/* Trail particles */}
      {trails.map(trail => (
        <div 
          key={trail.id}
          className="cursor-trail-particle"
          style={getTrailStyle(trail)}
        />
      ))}
    </div>
  );
};

export default EnhancedCustomCursor;