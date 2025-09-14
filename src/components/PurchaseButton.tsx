import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Rocket, AlertCircle, Check } from 'lucide-react';

interface PurchaseButtonProps {
  onClick: () => void;
  className?: string;
  text?: {
    default: string;
    loading: string;
    success: string;
    error: string;
  };
  isLoading?: boolean; // Control from parent component
  isSuccess?: boolean; // Control from parent component
  hasError?: boolean; // Control from parent component
  errorTimeout?: number;
}

const PurchaseButton: React.FC<PurchaseButtonProps> = ({
  onClick,
  className = '',
  text = {
    default: 'Purchase Package',
    loading: 'Generating...',
    success: 'Package Secured!',
    error: 'Try Again',
  },
  isLoading: externalIsLoading,
  isSuccess: externalIsSuccess,
  hasError: externalHasError,
  errorTimeout = 3000,
}) => {
  // Use internal state if external state is not provided
  const [internalLoading, setInternalLoading] = useState(false);
  const [internalSuccess, setInternalSuccess] = useState(false);
  const [internalError, setInternalError] = useState(false);
  
  // Determine which state to use (internal or external)
  const isLoading = externalIsLoading !== undefined ? externalIsLoading : internalLoading;
  const isSuccess = externalIsSuccess !== undefined ? externalIsSuccess : internalSuccess;
  const hasError = externalHasError !== undefined ? externalHasError : internalError;
  
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Clean up any timeouts when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  // Reset error state after timeout
  useEffect(() => {
    if (hasError) {
      timeoutRef.current = setTimeout(() => {
        if (externalHasError === undefined) {
          setInternalError(false);
        }
      }, errorTimeout);
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [hasError, errorTimeout, externalHasError]);
  
  // Handle click with internal state management
  const handleClick = useCallback(() => {
    // Only process if not already in loading or success state
    if (!isLoading && !isSuccess) {
      // If we're controlling internal state
      if (externalIsLoading === undefined) {
        setInternalLoading(true);
        
        // Simulate a loading period if not controlled externally
        timeoutRef.current = setTimeout(() => {
          setInternalLoading(false);
          setInternalSuccess(true);
          
          // After a delay, reset success state
          timeoutRef.current = setTimeout(() => {
            setInternalSuccess(false);
          }, 2000);
        }, 1500);
      }
      
      // Call the onClick handler from props
      onClick();
    }
  }, [isLoading, isSuccess, externalIsLoading, onClick]);
  
  // Button content based on state
  const getButtonContent = () => {
    if (hasError) {
      return (
        <>
          <AlertCircle className="mr-2 h-5 w-5" />
          {text.error}
        </>
      );
    } else if (isSuccess) {
      return (
        <>
          <Check className="mr-2 h-5 w-5" />
          {text.success}
        </>
      );
    } else if (isLoading) {
      return (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {text.loading}
        </>
      );
    } else {
      return (
        <>
          {text.default}
          <Rocket className="ml-2 h-5 w-5" />
        </>
      );
    }
  };
  
  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      disabled={isLoading}
      className={`
        premium-purchase-btn
        py-4 px-8 rounded-lg
        font-bold text-white text-lg
        transition-all duration-300
        min-w-max
        w-full md:w-auto
        ${isLoading ? 'loading' : ''}
        ${isSuccess ? 'success' : ''}
        ${hasError ? 'error' : ''}
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, #785BFA, #6349D5)',
        boxShadow: '0 4px 15px rgba(107, 76, 230, 0.35), 0 8px 25px rgba(107, 76, 230, 0.2)'
      }}
    >
      {/* Button text and icon */}
      <span className="relative z-10 flex items-center justify-center">
        {getButtonContent()}
      </span>
    </button>
  );
};

export default PurchaseButton;