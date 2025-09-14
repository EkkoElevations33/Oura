import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  title: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  iconPosition?: 'left' | 'right';
  enableDesktopCollapse?: boolean;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  defaultOpen = false,
  children,
  className = '',
  headerClassName = '',
  contentClassName = '',
  iconPosition = 'right',
  enableDesktopCollapse = false
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [contentHeight, setContentHeight] = useState<number | 'auto'>(defaultOpen ? 'auto' : 0);
  const [isMobileView, setIsMobileView] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const uniqueId = useRef(`section-${Math.random().toString(36).substring(2, 9)}`);
  
  // Check if we're in mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth < 768);
      
      // If switching to desktop and desktop collapse isn't enabled, always open
      if (window.innerWidth >= 768 && !enableDesktopCollapse) {
        setIsOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, [enableDesktopCollapse]);
  
  // Animate content height when opening/closing
  useEffect(() => {
    if (contentRef.current) {
      // Always visible on desktop unless enableDesktopCollapse is true
      if (!isMobileView && !enableDesktopCollapse) {
        setIsOpen(true);
        setContentHeight('auto');
        return;
      }
      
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
        setContentHeight(contentRef.current.scrollHeight);
        
        // Then animate to 0 on next frame
        requestAnimationFrame(() => {
          setContentHeight(0);
        });
      }
    }
  }, [isOpen, isMobileView, enableDesktopCollapse]);

  // Only collapsible on mobile or if explicitly enabled for desktop
  const isCollapsible = isMobileView || enableDesktopCollapse;
  
  return (
    <div className={`collapsible-section ${className}`}>
      <button
        className={`w-full text-left py-4 flex items-center justify-between 
          ${isCollapsible ? 'cursor-pointer' : 'cursor-default pointer-events-none'} 
          min-h-[44px] collapsible-header ${headerClassName}`}
        onClick={() => isCollapsible && setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={uniqueId.current}
        disabled={!isCollapsible}
        type="button"
        role={isCollapsible ? "button" : undefined}
      >
        {iconPosition === 'left' && isCollapsible && (
          <ChevronDown 
            className={`toggle-indicator h-5 w-5 text-purple-400 mr-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
            aria-hidden="true"
          />
        )}
        
        <div className="flex-1">{title}</div>
        
        {iconPosition === 'right' && isCollapsible && (
          <ChevronDown 
            className={`toggle-indicator h-5 w-5 text-purple-400 ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
            aria-hidden="true"
          />
        )}
      </button>
      
      <div
        id={uniqueId.current}
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 collapsible-content ${contentClassName}`}
        style={{
          height: !isCollapsible ? 'auto' : (typeof contentHeight === 'number' ? `${contentHeight}px` : contentHeight),
          opacity: isOpen || !isCollapsible ? 1 : 0
        }}
        aria-hidden={!isOpen && isCollapsible}
      >
        <div className={`pb-4 ${isOpen || !isCollapsible ? 'block' : 'sr-only'}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default CollapsibleSection;