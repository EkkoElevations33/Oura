import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, X, Loader } from 'lucide-react';

interface AIChatCallButtonProps {
  phoneNumber: string;
  position?: 'bottom-right' | 'bottom-left';
}

const AIChatCallButton: React.FC<AIChatCallButtonProps> = ({
  phoneNumber,
  position = 'bottom-right'
}) => {
  // Format phone number for tel: protocol
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Button states
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  // Get position classes based on the position prop
  const getPositionClasses = () => {
    switch(position) {
      case 'bottom-right': return 'bottom-6 right-6';
      default: return 'bottom-6 right-6';
    }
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
  }, []);

  // Handle click outside to close options
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (optionsRef.current && buttonRef.current && 
          !optionsRef.current.contains(event.target as Node) && 
          !buttonRef.current.contains(event.target as Node) &&
          isOpen) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle escape key to close options
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isOpen]);

  // Handle direct call
  const handleDirectCall = () => {
    setIsLoading(true);
    
    // Simulate connection delay for better UX
    setTimeout(() => {
      window.location.href = `tel:+${formattedPhoneNumber}`;
      setIsLoading(false);
    }, 300);
  };

  return (
    <>
      {/* Main Button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed ${getPositionClasses()} z-[9999] w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.15)] hover:bg-indigo-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 ${isMounted ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Open AI Chat and Call Options"
      >
        <MessageSquare size={28} />
        
        {/* Hover Tooltip */}
        {isHovered && !isOpen && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-indigo-500/30 text-white text-sm whitespace-nowrap animate-fadeIn shadow-lg">
            Chat and Call AI Assistant
            <div className="absolute bottom-[-8px] right-4 w-4 h-4 bg-white/10 backdrop-blur-md border-r border-b border-indigo-500/30 transform rotate-45"></div>
          </div>
        )}
      </button>
      
      {/* Options Menu */}
      {isOpen && (
        <div 
          ref={optionsRef}
          className="fixed bottom-24 right-6 z-[9999] bg-gradient-to-br from-background-dark/95 to-indigo-900/20 backdrop-blur-xl border border-indigo-500/30 rounded-xl overflow-hidden shadow-2xl animate-fadeIn w-60"
        >
          <div className="px-4 py-3 border-b border-indigo-500/20 flex items-center">
            <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center mr-3">
              <MessageSquare className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">AI Assistant</h3>
              <div className="flex items-center text-xs text-gray-300">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                <span>Available 24/7</span>
              </div>
            </div>
          </div>
          
          <div className="p-3 space-y-2">
            {/* Chat Option */}
            <button 
              onClick={() => {
                // Open chatbot
                const chatToggle = document.querySelector('.chat-toggle-button') as HTMLElement;
                if (chatToggle) chatToggle.click();
                setIsOpen(false);
              }}
              className="w-full p-3 rounded-lg flex items-center text-left hover:bg-white/10 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mr-3">
                <MessageSquare className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <div className="font-medium text-white">Chat with AI</div>
                <div className="text-xs text-gray-300">Get instant answers</div>
              </div>
            </button>
            
            {/* Call Option */}
            <button 
              onClick={handleDirectCall}
              className="w-full p-3 rounded-lg flex items-center text-left hover:bg-white/10 transition-all"
              disabled={isLoading}
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mr-3">
                {isLoading ? (
                  <Loader className="w-5 h-5 text-green-400 animate-spin" />
                ) : (
                  <Phone className="w-5 h-5 text-green-400" />
                )}
              </div>
              <div>
                <div className="font-medium text-white">Call AI Receptionist</div>
                <div className="text-xs text-gray-300">Speak with our virtual assistant</div>
              </div>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatCallButton;