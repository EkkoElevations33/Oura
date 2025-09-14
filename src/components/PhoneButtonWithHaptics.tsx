import React, { useState, useRef, useEffect } from 'react';
import { Phone } from 'lucide-react';

// Constants for accessibility and performance
const MINIMUM_TOUCH_TARGET_SIZE = 44; // px
const DEBOUNCE_TIME = 250; // ms
const LOADING_THRESHOLD = 150; // ms
const HAPTIC_VIBRATION_DURATION = 15; // ms

interface PhoneButtonWithHapticsProps {
  phoneNumber: string;
  text?: string;
  className?: string;
  ariaLabel?: string;
}

const PhoneButtonWithHaptics: React.FC<PhoneButtonWithHapticsProps> = ({
  phoneNumber,
  text = "Call Now",
  className = "",
  ariaLabel,
}) => {
  // States for UI feedback
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Refs for tracking and cleanup
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const loadingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isClickableRef = useRef(true);
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);
  
  // Format the phone number (remove non-digits)
  const cleanPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Debounced click handler
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Prevent rapid clicks
    if (!isClickableRef.current) {
      e.preventDefault();
      return;
    }
    
    // Disable clicking temporarily
    isClickableRef.current = false;
    
    // Set loading after a threshold to avoid flickering for fast operations
    loadingTimerRef.current = setTimeout(() => {
      setIsLoading(true);
    }, LOADING_THRESHOLD);
    
    // Enable clicking after debounce period
    debounceTimerRef.current = setTimeout(() => {
      isClickableRef.current = true;
      
      // Also clear loading state if it was set
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
      setIsLoading(false);
    }, DEBOUNCE_TIME);
    
    // Trigger haptic feedback if available
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(HAPTIC_VIBRATION_DURATION);
      } catch (e) {
        // Fail silently if vibration API is not supported
      }
    }
  };
  
  return (
    <a
      ref={buttonRef}
      href={`tel:+${cleanPhoneNumber}`}
      className={`
        relative flex items-center justify-center gap-2
        px-5 py-3 rounded-lg
        bg-gradient-to-r from-[#6B4CE6] to-[#8A6FFF] 
        text-white font-medium
        shadow-md hover:shadow-lg
        transform transition-all duration-300
        hover:-translate-y-1
        active:translate-y-0
        min-w-[${MINIMUM_TOUCH_TARGET_SIZE}px]
        min-h-[${MINIMUM_TOUCH_TARGET_SIZE}px]
        ${isLoading ? 'pointer-events-none opacity-90' : ''}
        ${className}
        cursor-pointer
      `}
      style={{ 
        touchAction: 'manipulation', // Improve touch handling
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={ariaLabel || `Call ${text}`}
      role="button"
      aria-busy={isLoading}
    >
      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#6B4CE6]/90 rounded-lg">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}
      
      {/* Icon */}
      <div className={`relative ${isHovered ? 'scale-110' : 'scale-100'} transition-transform duration-300`}>
        <Phone className="h-5 w-5" />
        
        {/* Pulsing circle for visual feedback */}
        <div className={`
          absolute -inset-1 
          rounded-full 
          bg-white/30 
          opacity-0 
          ${isHovered ? 'animate-ping opacity-30' : ''}
        `}></div>
      </div>
      
      {/* Text */}
      <span className={`${isHovered ? 'translate-x-1' : 'translate-x-0'} transition-transform duration-300`}>
        {text}
      </span>
      
      {/* Fallback for older browsers */}
      <noscript>
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z'/%3E%3C/svg%3E"
          alt="Call"
          className="w-5 h-5 mr-2"
        />
        Call {text}
      </noscript>
    </a>
  );
};

export default PhoneButtonWithHaptics;