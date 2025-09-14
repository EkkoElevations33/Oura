import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface MobileServiceAccordionProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  id: string;
  defaultOpen?: boolean;
}

const MobileServiceAccordion: React.FC<MobileServiceAccordionProps> = ({
  title,
  subtitle,
  icon,
  children,
  id,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [contentHeight, setContentHeight] = useState<number | 'auto'>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [touchActive, setTouchActive] = useState(false);
  
  // Set initial content height when accordion opens/closes
  useEffect(() => {
    if (!contentRef.current) return;
    
    if (isOpen) {
      // Set to actual height first
      setContentHeight(contentRef.current.scrollHeight);
      
      // Then set to auto after animation completes
      const timer = setTimeout(() => {
        setContentHeight('auto');
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      // Set fixed height first to enable animation from auto
      if (contentHeight === 'auto' && contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
      
      // Then animate to 0 on next frame
      requestAnimationFrame(() => {
        setContentHeight(0);
      });
    }
  }, [isOpen]);

  // For touch feedback
  const handleTouchStart = () => setTouchActive(true);
  const handleTouchEnd = () => setTouchActive(false);
  
  return (
    <div className={`border border-purple-500/20 rounded-lg overflow-hidden mb-4 ${
      isOpen ? 'bg-white/10' : 'bg-white/5'
    }`}>
      <button 
        className={`w-full text-left p-4 flex items-center justify-between touch-feedback
          ${touchActive ? 'card-touch-active' : ''}
          ${isOpen ? 'toggle-expanded' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center mr-3">
            {icon}
          </div>
          
          <div>
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="text-xs text-gray-300 line-clamp-1">{subtitle}</p>
          </div>
        </div>
        
        <ChevronDown 
          className={`toggle-indicator w-6 h-6 text-purple-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`} 
        />
      </button>
      
      <div
        id={`accordion-content-${id}`}
        ref={contentRef}
        className="collapsible-content"
        style={{
          height: typeof contentHeight === 'number' ? `${contentHeight}px` : contentHeight,
          opacity: isOpen ? 1 : 0
        }}
      >
        <div className="px-4 pb-4 pt-0 border-t border-purple-500/10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MobileServiceAccordion;