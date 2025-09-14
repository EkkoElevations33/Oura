import React, { useState, useRef, useEffect } from 'react';
import { Phone } from 'lucide-react';

interface PhoneButtonProps {
  phoneNumber: string;
  text?: string;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  onClick?: () => void;
}

const PhoneButton: React.FC<PhoneButtonProps> = ({
  phoneNumber,
  text = 'Call Now',
  className = '',
  iconClassName = '',
  textClassName = '',
  onClick
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
    };
  }, []);

  // Format phone number for tel: protocol
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Debounced click handler to prevent multiple rapid clicks
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If already loading or debounced, prevent action
    if (isLoading || debounceTimeoutRef.current) {
      e.preventDefault();
      return;
    }
    
    // Debounce the click for 250ms
    debounceTimeoutRef.current = setTimeout(() => {
      debounceTimeoutRef.current = null;
    }, 250);
    
    // Set loading state with 150ms threshold to avoid flash
    loadingTimeoutRef.current = setTimeout(() => {
      setIsLoading(true);
    }, 150);
    
    // Apply touched animation for mobile
    setIsTouched(true);
    setTimeout(() => setIsTouched(false), 600);
    
    // Try to trigger haptic feedback on supported devices
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
    
    // Call custom onClick handler if provided
    if (onClick) {
      onClick();
    }
    
    // Reset loading state after a delay to simulate connection
    setTimeout(() => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <a
      ref={buttonRef}
      href={`tel:+${formattedPhoneNumber}`}
      onClick={handleClick}
      className={`
        interactive-phone-btn
        ${isLoading ? 'btn-loading' : ''}
        ${isTouched ? 'touched' : ''}
        flex items-center justify-center py-3 px-5 rounded-lg
        bg-gradient-to-r from-[#6B4CE6] to-[#8A6FFF] text-white
        shadow-lg shadow-[#6B4CE6]/20
        transition-all duration-250
        relative
        ${className}
      `}
      // ARIA attributes for accessibility
      role="button"
      aria-label={`Call ${text} at ${phoneNumber}`}
      aria-busy={isLoading}
    >
      {/* Loading indicator */}
      {isLoading && (
        <div className="loading-indicator">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}

      {/* Icon and text */}
      <div className="relative z-10 flex items-center">
        <div className={`mr-2 ${iconClassName} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
          <Phone className="h-5 w-5" />
        </div>
        <span className={`font-medium ${textClassName} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
          {text}
        </span>
      </div>

      {/* Animated pulse rings - only visible on active state */}
      <div className="absolute inset-0 phone-pulse-rings opacity-0 group-active:opacity-100"></div>

      {/* Fallback for browsers that don't support modern CSS */}
      <noscript>
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z'/%3E%3C/svg%3E"
          alt="Phone icon" 
          className="w-5 h-5 mr-2"
        />
      </noscript>
    </a>
  );
};

export default PhoneButton;