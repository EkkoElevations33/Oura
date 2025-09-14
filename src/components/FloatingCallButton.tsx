import React, { useState, useRef, useEffect } from 'react';
import { Phone } from 'lucide-react';

interface FloatingCallButtonProps {
  phoneNumber: string;
  text?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const FloatingCallButton: React.FC<FloatingCallButtonProps> = ({
  phoneNumber,
  text = "Talk to 24/7 Receptionist",
  position = "bottom-left"
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  
  // Format phone number for tel: protocol
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Check if device has touch support
  const hasTouchSupport = () => {
    return ('ontouchstart' in window) || 
           (navigator.maxTouchPoints > 0) ||
           (navigator.msMaxTouchPoints > 0);
  };
  
  // Add entrance animation on component mount
  useEffect(() => {
    setIsMounted(true);
    if (buttonRef.current) {
      buttonRef.current.classList.add('call-button-entrance');
      
      // Remove the class after animation completes
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.classList.remove('call-button-entrance');
          buttonRef.current.classList.add('call-button-float');
        }
      }, 1000);
    }
    
    // Handle clicks outside to collapse expanded tooltip
    const handleClickOutside = (e: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(e.target as Node) && isExpanded) {
        setIsExpanded(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      setIsMounted(false);
    };
  }, [isExpanded]);

  const handleClick = () => {
    // Implement loading state for better user feedback
    setIsLoading(true);
    
    // Reset loading state after simulating connection delay
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
    
    // Trigger haptic feedback on devices that support it
    if (navigator.vibrate) {
      try {
        navigator.vibrate(15); // 15ms vibration
      } catch (e) {
        // Silently fail if vibration API is not supported
      }
    }
  };
  
  const getPositionClasses = () => {
    switch(position) {
      case 'bottom-right': return 'bottom-8 right-8';
      case 'top-right': return 'top-8 right-8';
      case 'top-left': return 'top-8 left-8';
      default: return 'bottom-8 left-8';
    }
  };
  
  return (
    <div className={`fixed ${getPositionClasses()} z-50 flex items-center ${isMounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`} style={{ marginLeft: "-10px" }}>
      {/* Expanded text - only shows when hovered/expanded */}
      {isExpanded && (
        <div className="mr-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-purple-500/30 text-white animate-fadeIn">
          {text}
        </div>
      )}
      
      {/* Call button */}
      <a
        ref={buttonRef}
        href={`tel:+${formattedPhoneNumber}`}
        onClick={handleClick}
        onMouseEnter={() => !hasTouchSupport() && setIsExpanded(true)}
        onMouseLeave={() => !hasTouchSupport() && setIsExpanded(false)}
        onFocus={() => setIsExpanded(true)}
        onBlur={() => setIsExpanded(false)}
        className="w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-lg hover:bg-purple-700 transition-all duration-300 cosmic-glow"
        aria-label={`Call ${text}`}
        role="button"
        style={{ 
          touchAction: 'manipulation'
        }}
      >
        <Phone size={32} className={isLoading ? 'animate-pulse' : ''} />
        
        {/* Touch-friendly tooltip that appears on mobile tap (controlled by JS) */}
        <span className="sr-only">{text}</span>
        
        {/* Ripple effect for touch feedback */}
        <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden pointer-events-none">
          <div className="touch-feedback rounded-full"></div>
        </div>
      </a>
    </div>
  );
};

export default FloatingCallButton;