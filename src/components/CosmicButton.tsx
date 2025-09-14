import React, { useRef, useEffect, useState } from 'react';
import { applyRippleEffect, playButtonSound, trackMousePosition } from '../utils/buttonEffects';

interface CosmicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  effect?: 
    | 'glow' 
    | 'float' 
    | 'ripple' 
    | 'stardust' 
    | 'dimension' 
    | 'pulse' 
    | 'border' 
    | 'nebula'
    | 'quantum'
    | 'stellar'
    | 'geometry'
    | 'nova'
    | 'hyperspace'
    | 'laser'
    | 'ring'
    | 'noise';
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  soundEffect?: boolean;
  children: React.ReactNode;
}

/**
 * Enhanced cosmic button component with advanced visual effects
 */
const CosmicButton: React.FC<CosmicButtonProps> = ({
  variant = 'primary',
  size = 'md',
  effect = 'glow',
  fullWidth = false,
  iconLeft,
  iconRight,
  soundEffect = true,
  className = '',
  children,
  onClick,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isActive, setIsActive] = useState(false);
  
  // Apply base class based on variant
  const baseClass = variant === 'primary' ? 'cosmic-btn' : 'cosmic-btn-secondary';
  
  // Apply effect class
  const effectClass = effect ? `cosmic-${effect}` : '';

  // Add neon glow effect class
  const neonClass = 'neon-glow';
  
  // Apply size class
  const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : size === 'xl' ? 'btn-xl' : '';
  
  // Apply width class
  const widthClass = fullWidth ? 'btn-full' : '';
  
  // Position-aware effects need mouse tracking
  const needsPositionTracking = ['stardust', 'stellar'].includes(effect);
  
  // Handle click with additional effects
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // If sound effects are enabled
    if (soundEffect) {
      playButtonSound('click');
    }
    
    // If ripple effect is enabled
    if (effect === 'ripple') {
      applyRippleEffect(e.nativeEvent, e.currentTarget);
    }
    
    // Add active state
    setIsActive(true);
    setTimeout(() => setIsActive(false), 200);
    
    // Call the original onClick handler if provided
    if (onClick) {
      onClick(e);
    }
  };
  
  // Handle mouse movement for position-aware effects
  useEffect(() => {
    const button = buttonRef.current;
    if (!button || !needsPositionTracking) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      trackMousePosition(e, button);
    };
    
    button.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
    };
  }, [needsPositionTracking]);
  
  // Handle hover sound effect
  useEffect(() => {
    const button = buttonRef.current;
    if (!button || !soundEffect) return;
    
    const handleMouseEnter = () => {
      playButtonSound('hover', 0.1);
    };
    
    button.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [soundEffect]);
  
  return (
    <button
      ref={buttonRef}
      className={`
        ${baseClass} 
        ${effectClass} 
        ${variant === 'primary' ? neonClass : ''}
        ${sizeClass} 
        ${widthClass} 
        ${isActive ? 'active' : ''} 
        ${className}
        ${needsPositionTracking ? 'btn-position-aware' : ''}
      `}
      onClick={handleClick}
      {...props}
    >
      <span className="btn-content">
        {iconLeft && <span className="icon-left">{iconLeft}</span>}
        {children}
        {iconRight && <span className="icon-right">{iconRight}</span>}
      </span>
    </button>
  );
};

export default CosmicButton;