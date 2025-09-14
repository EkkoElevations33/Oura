import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getCurrentPage, handleInitialPageLoad } from '../utils/routeManager';

interface PageManagerProps {
  children: React.ReactNode;
}

/**
 * Component to manage page loading, section visibility, and scroll behavior
 * across different routes
 */
const PageManager: React.FC<PageManagerProps> = ({ children }) => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState<'home' | 'features' | 'consultation' | 'checkout' | 'confirmation' | 'other'>(getCurrentPage());
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  
  // Handle initial page load
  useEffect(() => {
    if (isInitialLoad) {
      handleInitialPageLoad((page) => {
        setCurrentPage(page);
      });
      setIsInitialLoad(false);
      
      console.log('Initial page load handled by PageManager');
    }
  }, [isInitialLoad]);
  
  // Handle route changes
  useEffect(() => {
    const page = getCurrentPage();
    setCurrentPage(page);
    
    // Always scroll to top on route change
    window.scrollTo(0, 0);
    
    console.log(`PageManager: Route changed to ${page}`);
  }, [location.pathname]);
  
  // Listen for popstate events (browser back/forward) to handle scroll position
  useEffect(() => {
    const handlePopState = () => {
      setTimeout(() => {
        const hash = window.location.hash;
        if (hash && hash.length > 0) {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo(0, 0);
        }
      }, 100);
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  // Expose the current page to the app through data attribute
  return (
    <div 
      data-current-page={currentPage} 
      className={`page-container page-${currentPage}`}
    >
      {children}
    </div>
  );
};

export default PageManager;

export { PageManager }