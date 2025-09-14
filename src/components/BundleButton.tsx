import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import MoneyParticles from './animations/MoneyParticles';
import SparkleEffect from './animations/SparkleEffect';

interface BundleButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const BundleButton: React.FC<BundleButtonProps> = ({
  onClick,
  isLoading,
  disabled = false,
  className = '',
  children
}) => {
  // Animation states
  const [showSparkles, setShowSparkles] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  // Set mounted flag
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);
  
  // Button click handler with animations
  const handleClick = () => {
    if (disabled || isLoading) return;
    
    // Activate money particles
    setShowParticles(true);
    
    // Activate sparkles for loading state
    setTimeout(() => {
      if (isMounted) {
        setShowParticles(false);
        setShowSparkles(true);
      }
    }, 300);
    
    // Call the original onClick handler
    onClick();
  };
  
  // Generate button content based on state
  const buttonContent = () => {
    if (isLoading) {
      return (
        <>
          <div className="relative mr-3">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {/* Floating sparkle around the spinner */}
            <div className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-white animate-ping"></div>
          </div>
          <span>Generating...</span>
        </>
      );
    }
    
    return children || (
      <>
        <span>Purchase Package</span>
        <ArrowRight className="ml-2 h-5 w-5" />
      </>
    );
  };
  
  return (
    <div className="relative">
      {/* Money particles animation */}
      <MoneyParticles
        containerRef={buttonRef}
        active={showParticles}
        count={25}
        duration={2}
      />
      
      {/* Sparkle effect for loading state */}
      <SparkleEffect 
        containerRef={buttonRef}
        active={showSparkles && isLoading}
        count={8}
        duration={1.5}
      />
      
      {/* Main button with shimmer effect */}
      <button
        ref={buttonRef}
        onClick={handleClick}
        disabled={disabled}
        className={`
          relative overflow-hidden w-full py-4 rounded-lg font-semibold
          flex items-center justify-center transition-all
          ${isLoading ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-size-200 animate-shimmer text-white' : 'cosmic-btn cosmic-glow'}
          ${disabled ? 'opacity-70 cursor-not-allowed' : 'btn-shimmer hover:scale-[1.02]'}
          ${className}
        `}
      >
        {buttonContent()}
      </button>
    </div>
  );
};

export default BundleButton;