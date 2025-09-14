import React, { useState, useRef, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';

interface CallToActionButtonProps {
  text: string;
  phoneNumber: string;
  className?: string;
  variant?: 'primary' | 'secondary';
  icon?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

const CallToActionButton: React.FC<CallToActionButtonProps> = ({
  text,
  phoneNumber,
  className = '',
  variant = 'primary',
  icon = true,
  fullWidth = false,
  onClick
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const timeoutRef = useRef<number | null>(null);
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  // Format phone number for tel: protocol (remove any non-digit characters)
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Handle click event
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Apply glitch effect when clicked
    if (buttonRef.current) {
      const timeoutId = applyGlitchEffect(buttonRef.current);
      if (timeoutId) {
        timeoutRef.current = timeoutId;
      }
    }
    
    // Set loading state
    setIsLoading(true);
    
    // Reset loading state after 1.5 seconds
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Call onClick handler if provided
    if (onClick) {
      onClick();
    }
  };
  
  // Determine button style based on variant
  const buttonStyle = variant === 'primary'
    ? 'cosmic-btn cosmic-glow'
    : 'cosmic-btn-secondary bg-purple-500/30 hover:bg-purple-500/40 border-purple-500/50';
  
  // Using a safer approach to conditional rendering
  const buttonContent = isLoading ? (
    <div className="flex items-center justify-center">
      <svg 
        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4"
        />
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <span>Connecting...</span>
    </div>
  ) : (
    <div className="flex items-center justify-center">
      {icon && <Phone className="w-5 h-5 mr-2" />}
      <span>{text}</span>
    </div>
  );
  
  return (
    <a
      ref={buttonRef}
      href={`tel:+${formattedPhoneNumber}`}
      onClick={handleClick}
      className={`${buttonStyle} ${fullWidth ? 'w-full' : ''} 
                 inline-flex items-center justify-center py-3 px-5 
                 font-medium rounded-lg transition-all duration-300 ${className}`}
      role="button"
      aria-label={`Call ${phoneNumber}`}
      data-phone={phoneNumber}
    >
      {buttonContent}
    </a>
  );
};

export default CallToActionButton;