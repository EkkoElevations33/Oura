import React, { useRef, useEffect } from 'react';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';

interface GlitchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  glitchColor?: string;
  children: React.ReactNode;
}

/**
 * A button component with built-in glitch effect on click
 * Can be used as a direct replacement for regular buttons
 */
const GlitchButton: React.FC<GlitchButtonProps> = ({
  variant = 'primary',
  glitchColor,
  onClick,
  className = '',
  children,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<number | null>(null);
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  // Apply the appropriate CSS classes based on variant
  const buttonClass = variant === 'primary' 
    ? 'cosmic-btn cosmic-glow' 
    : 'cosmic-btn-secondary';
  
  // Custom style for optional glitch color
  const customStyle = glitchColor ? { '--glitch-color': glitchColor } : {};
  
  // Handle click event to apply glitch effect
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Apply glitch effect
    if (buttonRef.current) {
      const timeoutId = applyGlitchEffect(buttonRef.current);
      if (timeoutId) {
        timeoutRef.current = timeoutId;
      }
    }
    
    // Call original onClick if provided
    if (onClick) {
      onClick(e);
    }
  };
  
  return (
    <button
      ref={buttonRef}
      className={`${buttonClass} ${className}`}
      onClick={handleClick}
      style={customStyle as React.CSSProperties}
      {...props}
    >
      <span>{children}</span>
    </button>
  );
};

export default GlitchButton;