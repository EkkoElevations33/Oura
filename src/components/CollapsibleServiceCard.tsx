import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleServiceCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  expanded?: boolean;
  children: React.ReactNode;
  className?: string;
}

const CollapsibleServiceCard: React.FC<CollapsibleServiceCardProps> = ({
  title,
  subtitle,
  icon,
  expanded: defaultExpanded = false,
  children,
  className = '',
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [contentHeight, setContentHeight] = useState<number | 'auto'>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const isMobile = useRef(false);
  
  // Check if we're on mobile
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      isMobile.current = mobile;
      
      // On desktop, we always show content
      if (!mobile) {
        setExpanded(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Measure content height for animations
  useEffect(() => {
    if (contentRef.current) {
      if (expanded) {
        setContentHeight(contentRef.current.scrollHeight);
        
        // After animation completes, set height to auto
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
  }, [expanded]);

  // Toggle expanded state
  const toggleExpand = () => {
    if (isMobile.current) {
      // Reset to a fixed height before collapsing (if currently expanded)
      if (expanded && contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
        
        // Wait for the browser to process the fixed height
        requestAnimationFrame(() => {
          setExpanded(!expanded);
        });
      } else {
        setExpanded(!expanded);
      }
    }
  };

  return (
    <div 
      className={`group bg-white/5 backdrop-blur-md rounded-lg border border-purple-500/20 
        transition-all duration-500 hover:border-purple-500/40 
        md:hover:translate-y-[-5px] md:hover:bg-white/10 md:hover:shadow-xl md:hover:shadow-purple-500/10
        ${expanded ? 'bg-white/10' : 'bg-white/5'}
        ${className}`}
    >
      <div
        className={`p-4 sm:p-6 ${isMobile.current ? 'cursor-pointer' : ''}`}
        onClick={toggleExpand}
        aria-expanded={expanded}
        role="button"
        tabIndex={isMobile.current ? 0 : -1}
        aria-controls={`service-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 group-hover:from-blue-600/30 group-hover:to-cyan-600/30 flex items-center justify-center mr-3 transform transition-all duration-500 group-hover:scale-110 flex-shrink-0">
            {icon}
          </div>
          
          <div className="flex-grow">
            <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 group-hover:text-white transition-colors">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 text-left group-hover:text-gray-200 transition-colors line-clamp-2 md:line-clamp-none">
              {subtitle}
            </p>
          </div>
          
          {/* Only show toggle icon on mobile */}
          <div className="md:hidden flex-shrink-0 ml-3 text-gray-400">
            {expanded ? (
              <ChevronUp className="w-6 h-6 transition-transform duration-300" />
            ) : (
              <ChevronDown className="w-6 h-6 transition-transform duration-300" />
            )}
          </div>
        </div>
      </div>
      
      {/* Collapsible content */}
      <div 
        ref={contentRef}
        id={`service-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
        className="overflow-hidden transition-all duration-300"
        style={{ 
          height: typeof contentHeight === 'number' ? `${contentHeight}px` : contentHeight,
          opacity: expanded ? 1 : 0
        }}
        aria-hidden={!expanded}
      >
        <div className={`px-4 pb-4 sm:px-6 sm:pb-6 border-t border-purple-500/10 pt-4 mt-0 ${expanded ? '' : 'hidden md:block'}`}>
          {children}
        </div>
      </div>
      
      {/* Touch feedback ripple effect */}
      <div className="md:hidden ripple-container overflow-hidden absolute inset-0 pointer-events-none rounded-lg">
        <div className="touch-ripple"></div>
      </div>
    </div>
  );
};

export default CollapsibleServiceCard;