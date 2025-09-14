import React, { useState, useRef } from 'react';
import { ArrowRight, Brain } from 'lucide-react';
import { sendNeuralWebhook, submitNeuralForm } from '../utils/neuralWebhookService';

interface NeuralAdvantageButtonProps {
  onClick?: () => void;
  className?: string;
  text?: React.ReactNode;
  trackingId?: string;
  section?: string;
  disabled?: boolean;
}

/**
 * Enhanced Neural Advantage Button with stardust particle effects 
 * and webhook tracking capabilities
 */
const NeuralAdvantageButton: React.FC<NeuralAdvantageButtonProps> = ({
  onClick,
  className = '',
  text,
  trackingId = 'neural-advantage-cta',
  section = 'Hero',
  disabled = false
}) => {
  const defaultText = 'Explore Your Neural Advantage';
  const buttonText = text || defaultText;
  const [isLoading, setIsLoading] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  // Handle button click with webhook integration
  const handleClick = async () => {
    if (isLoading || disabled) {
      console.log('Button click prevented: button is loading or disabled');
      return;
    }
  
    setIsLoading(true);
    setShowSparkles(true);
    
    console.log('Neural advantage button clicked with trackingId:', trackingId);
    
    // Hide sparkles and reset loading after animation
    setTimeout(() => {
      setShowSparkles(false);
      setIsLoading(false);
    }, 800);

    // Call the onClick handler for intended functionality (modal, navigation, etc.)
    if (onClick) {
      try {
        onClick();
      } catch (error) {
        console.error('Error in onClick handler:', error);
      }
    }
  };
  
  return (
    <button
      ref={buttonRef} 
      onClick={(e) => {
        e.preventDefault(); // Prevent default to avoid form submission
        handleClick();
        console.log('Neural advantage button clicked');
      }}
      disabled={isLoading || disabled}
      className={`
        neural-button-stardust neural-3d neural-magnetic
        group relative overflow-hidden rounded-lg px-8 py-5 
        font-medium text-white shadow-xl transition-all duration-300 
        hover:shadow-neon hover:scale-[1.03] active:scale-[0.98] 
        disabled:opacity-70 disabled:cursor-not-allowed
        min-h-[60px] flex items-center justify-center
        ${className}
      `}
      data-tracking-id={trackingId}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7] via-indigo-600 to-[#B829F7] bg-size-200 bg-pos-0 transition-all duration-500 group-hover:bg-pos-100 -z-10 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA3NSIvPjwvc3ZnPg==')]"></div>
      
      {/* Shine effect on hover */}
      <div className="absolute inset-0 w-1/3 bg-white/30 skew-x-30 -translate-x-full group-hover:translate-x-[400%] transition-all duration-1000 ease-in-out -z-5"></div>
      
      {/* Container for stardust particles */}
      <div className="stardust-container absolute inset-0 overflow-visible pointer-events-none z-20"></div>
      
      {/* Button content */}
      <div className="relative z-30 flex items-center justify-center w-full h-full">
        <Brain className="mr-2 h-5 w-5 group-hover:scale-125 transition-transform duration-300" aria-hidden="true" />
        <span className="text-shimmer font-space tracking-wide text-center whitespace-nowrap overflow-hidden text-ellipsis">{buttonText}</span>
        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
      
      {/* Loading state */}
      {isLoading && (
        <div className="absolute inset-0 bg-indigo-900/50 flex items-center justify-center z-40">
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

      {/* Pulsing glow effect */}
      <div className="absolute inset-0 -z-20 rounded-lg blur-xl opacity-60 transition-all duration-1000 group-hover:opacity-100 bg-gradient-to-r from-[#B829F7] to-indigo-600"></div>
    </button>
  );
};

export default NeuralAdvantageButton;