import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X as CloseIcon, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Loader,
  ChevronDown,
  InfoIcon,
  Rocket
} from 'lucide-react';
import { useChatbot } from '../context/ChatbotContext';

interface ChatbotComponentProps {
  initiallyOpen?: boolean;
}

const ChatbotComponent: React.FC<ChatbotComponentProps> = ({ initiallyOpen = false }) => {
  const { 
    messages, 
    sendMessage, 
    isTyping, 
    greeting,
    clearMessages
  } = useChatbot();
  
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const [messageText, setMessageText] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);
  const [showGreeting, setShowGreeting] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageContainerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const chatboxRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Add entrance animation on component mount
  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.classList.add('chatbot-button-entrance');
      
      // Remove the class after animation completes
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.classList.remove('chatbot-button-entrance');
          buttonRef.current.classList.add('chatbot-button-float');
        }
      }, 1000);
    }
  }, []);

  // Check if mobile device and adjust accordingly
  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 768;
      setIsFullScreen(isMobile && isOpen);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, [isOpen]);

  const toggleChat = () => {
    setIsOpen(prev => !prev);
    if (!isOpen) {
      // When opening, make sure it's expanded
      setIsExpanded(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      sendMessage(messageText);
      setMessageText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button - Hidden initially but can be referenced by the AIChatCallButton */}
      <button 
        ref={buttonRef}
        onClick={toggleChat}
        onMouseEnter={() => setShowGreeting(true)}
        onMouseLeave={() => setShowGreeting(false)}
        className="chat-toggle-button w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-lg hover:bg-purple-700 transition-all duration-300 cosmic-glow cursor-pointer hidden"
        aria-label={isOpen ? "Close chat" : "Open EkkoElevations33 chat assistant"}
        style={{ position: 'fixed', bottom: '32px', right: '32px', zIndex: 999 }}
      >
        {isOpen ? <CloseIcon size={24} /> : <MessageSquare size={24} />}

        {/* Greeting tooltip on hover */}
        {showGreeting && !isOpen && (
          <div className="absolute bottom-full right-0 mb-2 w-52 p-3 bg-white/90 text-gray-800 rounded-lg shadow-lg text-sm">
            <p>Hi there! 👋 Need help?</p>
            <div className="absolute right-4 bottom-[-8px] w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white/90"></div>
          </div>
        )}
      </button>

      {/* Chat Window */}
      <div 
        ref={chatboxRef}
        className={`fixed z-50 transition-all duration-300 transform ${
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
        } ${isFullScreen ? 'chatbox-mobile-fullscreen' : 'bottom-20 right-5 w-96 max-w-full rounded-2xl shadow-2xl'}`}
        style={{ maxHeight: isFullScreen ? '100%' : 'calc(100vh - 100px)' }}
      >
        {/* Chat Header */}
        <div className="chatbox-header bg-gradient-to-r from-purple-800 to-indigo-800 rounded-t-2xl p-4 flex items-center justify-between border-b border-purple-700">
          <div className="flex items-center">
            <div className="mr-3 bg-purple-700/50 w-10 h-10 rounded-full flex items-center justify-center">
              <Bot className="h-5 w-5 text-purple-200" />
            </div>
            <div>
              <h3 className="font-semibold text-white">EkkoElevations33 Assistant</h3>
              <div className="flex items-center">
                <span className="animate-pulse bg-green-400 w-2 h-2 rounded-full mr-2"></span>
                <span className="text-xs text-purple-200">Online</span>
              </div>
            </div>
          </div>
          <div className="flex">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-purple-200 hover:text-white transition-colors cursor-pointer"
              aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
            >
              <ChevronDown className={`transform transition-transform ${isExpanded ? '' : 'rotate-180'}`} size={18} />
            </button>
            <button 
              onClick={toggleChat}
              className="p-2 text-purple-200 hover:text-white transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        {/* Chat Body - Conditionally rendered based on isExpanded */}
        {isExpanded && (
          <>
            {/* Messages Container */}
            <div 
              className="chatbox-messages bg-background-dark/90 backdrop-blur-lg p-4 h-96 overflow-y-auto flex flex-col space-y-4 custom-scrollbar"
              ref={messageContainerRef}
              style={{ height: isFullScreen ? 'calc(100% - 128px)' : '300px' }}
            >
              {/* Welcome Message */}
              <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-3 text-sm text-white">
                <div className="flex items-start mb-2">
                  <InfoIcon size={16} className="text-purple-400 mr-2 mt-0.5 flex-shrink-0" />
                  <p>
                    Welcome to the EkkoElevations33 AI Assistant. I'm here to provide accurate, helpful information and assist with your questions and tasks.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button 
                    onClick={() => sendMessage("What capabilities do you offer?")}
                    className="text-xxs bg-white/10 hover:bg-white/20 py-1 px-2 rounded-full text-purple-200 transition-colors cursor-pointer"
                  >
                    What can you do?
                  </button>
                  <button 
                    onClick={() => sendMessage("Tell me about your pricing options")}
                    className="text-xxs bg-white/10 hover:bg-white/20 py-1 px-2 rounded-full text-purple-200 transition-colors cursor-pointer"
                  >
                    Pricing options
                  </button>
                  <button 
                    onClick={() => sendMessage("How do I get started?")}
                    className="text-xxs bg-white/10 hover:bg-white/20 py-1 px-2 rounded-full text-purple-200 transition-colors cursor-pointer"
                  >
                    How to get started
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start space-x-2 ${msg.sender === 'ai' ? '' : 'justify-end'}`}>
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-purple-700/50 flex items-center justify-center flex-shrink-0">
                      <Bot size={16} className="text-purple-200" />
                    </div>
                  )}
                  
                  <div className={`chatbox-message rounded-lg p-3 max-w-[80%] ${
                    msg.sender === 'ai' 
                      ? 'bg-white/5 backdrop-blur-sm text-gray-300' 
                      : 'bg-purple-600/90 backdrop-blur-sm text-white ml-auto'
                  }`}>
                    {msg.text}
                  </div>
                  
                  {msg.sender !== 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-purple-600/50 flex items-center justify-center flex-shrink-0">
                      <User size={16} className="text-white" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 rounded-full bg-purple-700/50 flex items-center justify-center flex-shrink-0">
                    <Bot size={16} className="text-purple-200" />
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 max-w-[80%] text-gray-300">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Auto-scroll anchor */}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="chatbox-input border-t border-gray-800 p-4 bg-background-dark/95">
              <form onSubmit={handleSubmit} className="relative">
                <textarea
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isTyping ? "Stellar AI is thinking..." : "Ask me anything..."}
                  disabled={isTyping}
                  className="w-full bg-white/5 border border-gray-700 rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-500 resize-none focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all duration-200 cursor-text"
                  rows={1}
                  style={{ maxHeight: '120px', minHeight: '44px' }}
                />
                <button
                  type="submit"
                  disabled={isTyping || !messageText.trim()}
                  className={`absolute right-3 bottom-2.5 p-1.5 rounded-full cursor-pointer ${
                    isTyping || !messageText.trim()
                      ? 'text-gray-600 cursor-not-allowed'
                      : 'text-purple-400 hover:text-purple-300 hover:bg-white/5'
                  } transition-colors`}
                >
                  <Send size={18} />
                </button>
              </form>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center text-xs text-gray-400">
                  <Sparkles size={12} className="mr-1 text-purple-400" />
                  <span>Powered by advanced cosmic intelligence</span>
                </div>
                <button 
                  onClick={clearMessages}
                  className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  Clear chat
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default ChatbotComponent;