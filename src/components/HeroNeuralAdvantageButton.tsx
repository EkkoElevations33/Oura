import React, { useState, useRef } from 'react';
import { ArrowRight, Brain } from 'lucide-react';
import { useModal } from '../context/ModalContext';

interface HeroNeuralAdvantageButtonProps {
  onClick?: () => void;
  className?: string;
  trackingId?: string;
  section?: string;
  disabled?: boolean;
}

/**
 * Hero Section Neural Advantage Button - Exact replica of hero section styling
 */
const HeroNeuralAdvantageButton: React.FC<HeroNeuralAdvantageButtonProps> = ({
  onClick,
  className = '',
  trackingId = 'hero-neural-advantage-cta',
  section = 'Hero',
  disabled = false
}) => {
  const { openNeuralAdvantageModal } = useModal();
  const [isLoading, setIsLoading] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  // Handle button click with exact hero section behavior
  const handleClick = async () => {
    if (isLoading || disabled) {
      return;
    }
  
    setIsLoading(true);
    
    console.log('Hero Neural advantage button clicked with trackingId:', trackingId);
    
    // Reset loading after animation
    setTimeout(() => {
      setIsLoading(false);
    }, 800);

    // Call the onClick handler for intended functionality
    if (onClick) {
      try {
        onClick();
      } catch (error) {
        console.error('Error in onClick handler:', error);
      }
    } else {
      // Default to opening the modal
      openNeuralAdvantageModal();
    }
  };
  
  return (
    <button
      ref={buttonRef} 
      onClick={handleClick}
      disabled={isLoading || disabled}
      className={`
        neural-button-stardust neural-3d neural-magnetic
        group relative overflow-hidden rounded-lg px-8 py-5 
        font-medium text-white shadow-xl transition-all duration-300 
        hover:shadow-neon hover:scale-[1.03] active:scale-[0.98] 
        disabled:opacity-70 disabled:cursor-not-allowed
        w-full sm:w-auto neural-submit-button font-space
        ${className}
      `}
      data-tracking-id={trackingId}
    >
      {/* Animated background gradient - exact match from hero */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7] via-indigo-600 to-[#B829F7] bg-size-200 bg-pos-0 transition-all duration-500 group-hover:bg-pos-100 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA3NSIvPjwvc3ZnPg==')]"></div>
      
      {/* Shine effect on hover - exact match */}
      <div className="absolute inset-0 w-1/3 bg-white/30 skew-x-30 -translate-x-full group-hover:translate-x-[400%] transition-all duration-1000 ease-in-out"></div>
      
      {/* Button content */}
      <div className="relative z-10 flex items-center">
        <Brain className="mr-2 h-5 w-5 group-hover:scale-125 transition-transform duration-300" aria-hidden="true" />
        <span className="text-shimmer font-space tracking-wide">Explore Your Neural Advantage</span>
        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
      
      {/* Loading state */}
      {isLoading && (
        <div className="absolute inset-0 bg-indigo-900/50 flex items-center justify-center">
          <svg 
            className="animate-spin h-5 w-5 text-white" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}

      {/* Pulsing glow effect - exact match */}
      <div className="absolute inset-0 -z-10 rounded-lg blur-xl opacity-60 transition-all duration-1000 group-hover:opacity-100 bg-gradient-to-r from-[#B829F7] to-indigo-600"></div>
    </button>
  );
};

export default HeroNeuralAdvantageButton;