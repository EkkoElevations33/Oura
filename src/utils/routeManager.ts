/**
 * Route Manager
 * Handles page load operations and ensures the correct sections display on route changes
 */

/**
 * Check which page is currently active based on the URL path
 * @returns The current page identifier
 */
export const getCurrentPage = (): 'home' | 'features' | 'consultation' | 'checkout' | 'confirmation' | 'other' => {
  // Get the current path
  const path = window.location.pathname;
  
  // Match the path to a page
  if (path === '/' || path === '') {
    return 'home';
  } else if (path === '/features') {
    return 'features';
  } else if (path === '/consultation') {
    return 'consultation';
  } else if (path === '/checkout') {
    return 'checkout';
  } else if (path === '/order-confirmation') {
    return 'confirmation';
  } else {
    return 'other';
  }
};

/**
 * Handle deep links (URLs with hash fragments)
 * @returns true if hash navigation was handled, false otherwise
 */
export const handleDeepLinks = (): boolean => {
  const hash = window.location.hash;
  
  if (hash && hash.length > 0) {
    // If there's a hash, scroll to that section after a short delay
    // to ensure the page has loaded properly
    setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
    }, 100);
  }
  
  return false;
};

/**
 * Reset page scroll position
 * @param smooth Whether to use smooth scrolling
 */
export const resetScrollPosition = (smooth = false): void => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

/**
 * Handle initial page load operations
 * @param onRouteDetected Optional callback for when route is detected
 */
export const handleInitialPageLoad = (
  onRouteDetected?: (page: 'home' | 'features' | 'consultation' | 'checkout' | 'confirmation' | 'other') => void
): void => {
  try {
    // Reset scroll position first
    resetScrollPosition();
    
    // Get current page
    const currentPage = getCurrentPage();
    
    // Call callback if provided
    if (onRouteDetected) {
      onRouteDetected(currentPage);
    }
    
    // Handle any deep links
    handleDeepLinks();
    
    // Log for debugging
    console.log(`Route manager: detected ${currentPage} page`);
    
  } catch (error) {
    // Error handling - log and default to homepage behavior
    console.error('Error in route manager:', error);
    
    // Default to homepage if there's an error
    if (onRouteDetected) {
      onRouteDetected('home');
    }
    
    // Make sure we're at the top of the page
    resetScrollPosition();
  }
};

export default {
  getCurrentPage,
  handleDeepLinks,
  resetScrollPosition,
  handleInitialPageLoad
};