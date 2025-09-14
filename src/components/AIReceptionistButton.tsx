import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, X, Loader } from 'lucide-react';

interface AIReceptionistButtonProps {
  phoneNumber: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const AIReceptionistButton: React.FC<AIReceptionistButtonProps> = ({
  phoneNumber,
  position = "bottom-left"
}) => {
  // Format phone number for tel: protocol
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Button states
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [messages, setMessages] = useState<{text: string; sender: 'user' | 'ai'}[]>([
    {text: "Hello! I'm your AI receptionist. How can I assist you today?", sender: 'ai'}
  ]);
  const [inputMessage, setInputMessage] = useState('');
  
  // Get position classes based on the position prop
  const getPositionClasses = () => {
    switch(position) {
      case 'bottom-right': return 'bottom-6 right-6';
      case 'top-right': return 'top-6 right-6';
      case 'top-left': return 'top-6 left-6';
      default: return 'bottom-6 left-6';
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

  // Handle click outside to close chat
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (chatRef.current && buttonRef.current && 
          !chatRef.current.contains(e.target as Node) && 
          !buttonRef.current.contains(e.target as Node) &&
          isOpen) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  // Handle escape key to close chat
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

  // Simulate AI response
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, {text: inputMessage, sender: 'user'}]);
    setInputMessage('');
    
    // Simulate AI thinking
    setIsLoading(true);
    
    // Simulate AI response after a delay
    setTimeout(() => {
      const responses = [
        "I'd be happy to help with that. Would you like me to connect you with one of our specialists?",
        "Thank you for reaching out. I can schedule a call with our team at your convenience.",
        "I understand your request. Let me find the best person to assist you.",
        "Thanks for your message. Would you prefer a call back or email response?",
        "I can help with that right away. Would you like me to transfer you to our support team?"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, {text: randomResponse, sender: 'ai'}]);
      setIsLoading(false);
    }, 1500);
  };
  
  // Handle direct call
  const handleDirectCall = () => {
    setIsLoading(true);
    
    // Add a slight delay for visual feedback
    setTimeout(() => {
      window.location.href = `tel:+${formattedPhoneNumber}`;
      setIsLoading(false);
    }, 300);
  };
  
  // Auto-scroll to bottom of messages when new messages are added
  useEffect(() => {
    if (isOpen && chatRef.current) {
      const messagesContainer = chatRef.current.querySelector('.messages-container');
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    }
  }, [messages, isLoading, isOpen]);

  return (
    <>
      {/* Main Button */}
      <a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={`tel:+${formattedPhoneNumber}`}
        onClick={(e) => {
          e.preventDefault(); // Prevent immediate call
          setIsOpen(true); // Open chat interface instead
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed ${getPositionClasses()} z-40 w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-md hover:bg-purple-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 ${isMounted ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Call AI Receptionist"
      >
        <Phone size={24} />
        
        {/* Hover Tooltip */}
        {isHovered && (
          <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-purple-500/30 text-white text-xs whitespace-nowrap shadow-lg animate-fadeIn">
            Call AI Receptionist
            <div className="absolute bottom-[-6px] left-3 w-3 h-3 bg-white/10 backdrop-blur-md border-r border-b border-purple-500/30 transform rotate-45"></div>
          </div>
        )}
      </a>
      
      {/* Chat Interface */}
      {isOpen && (
        <div 
          ref={chatRef}
          className="fixed bottom-24 left-6 z-50 w-80 sm:w-96 bg-background-dark/95 backdrop-blur-xl border border-purple-500/30 rounded-xl shadow-2xl flex flex-col animate-fadeIn"
          style={{ maxHeight: 'calc(100vh - 150px)' }}
        >
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-purple-500/20 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-purple-500/15 flex items-center justify-center mr-3">
                <Phone className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-white">AI Receptionist</h3>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                  <span className="text-xs text-gray-300">Available 24/7</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto messages-container custom-scrollbar">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex ${message.sender === 'ai' ? 'items-start' : 'items-end justify-end'}`}
                >
                  {message.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                      <Phone className="w-4 h-4 text-purple-400" />
                    </div>
                  )}
                  <div 
                    className={`max-w-[85%] rounded-lg p-3 ${
                      message.sender === 'ai' 
                        ? 'bg-white/10 text-gray-200' 
                        : 'bg-purple-600 text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                    <Phone className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="bg-white/10 max-w-[85%] rounded-lg p-3 text-gray-200">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Input Area */}
          <div className="p-3 border-t border-purple-500/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type your message..."
                className="flex-1 p-3 rounded-lg bg-white/5 border border-purple-500/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                aria-label="Send message"
              >
                {isLoading ? <Loader size={18} className="animate-spin" /> : <MessageSquare size={18} />}
              </button>
            </div>
            
            {/* Direct Call Option */}
            <div className="flex items-center justify-center mt-3">
              <button
                onClick={handleDirectCall}
                className="py-2 px-4 bg-green-600/80 hover:bg-green-600 rounded-full text-white text-sm font-medium flex items-center transition-colors"
                disabled={isLoading}
              >
                <Phone size={16} className="mr-2" />
                {isLoading ? "Connecting..." : "Call Directly"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIReceptionistButton;