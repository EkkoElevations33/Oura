/**
 * Button Click Effects
 * Adds engaging animations to CTA buttons across the website
 */

/**
 * Apply a ripple effect that starts from the click position
 * @param event - Mouse or touch event
 * @param element - Button element to apply the effect to
 */
export const applyRippleEffect = (event: MouseEvent | TouchEvent, element: HTMLElement) => {
  // Get position relative to the button
  const rect = element.getBoundingClientRect();
  
  // Get click position
  const x = event instanceof MouseEvent
    ? event.clientX - rect.left 
    : event.touches[0].clientX - rect.left;
    
  const y = event instanceof MouseEvent
    ? event.clientY - rect.top
    : event.touches[0].clientY - rect.top;

  // Create ripple element
  const ripple = document.createElement('span');
  ripple.className = 'btn-ripple-effect';
  
  // Calculate size to ensure ripple covers button
  // Use the larger dimension to ensure full coverage
  const size = Math.max(rect.width, rect.height) * 2;
  
  // Position the ripple element
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  
  // Add ripple to button
  element.appendChild(ripple);
  
  // Add pressed state and slight scale down
  element.classList.add('btn-pressed');
  
  // Remove ripple after animation completes
  setTimeout(() => {
    ripple.remove();
    element.classList.remove('btn-pressed');
  }, 400); // Match CSS animation duration
};

/**
 * Apply haptic feedback on mobile devices
 * @param intensity - Vibration intensity in milliseconds
 */
export const applyHapticFeedback = (intensity = 15) => {
  if (navigator.vibrate) {
    try {
      navigator.vibrate(intensity);
    } catch (e) {
      // Silently fail if vibration API is not supported
      console.debug('Vibration API not supported');
    }
  }
};

/**
 * Add accessibility attributes for interactive elements
 * @param element - Button or interactive element
 */
export const addAccessibilityAttributes = (element: HTMLElement) => {
  // Add aria-pressed if it's not present
  if (!element.hasAttribute('aria-pressed') && 
      (element.tagName === 'BUTTON' || element.getAttribute('role') === 'button')) {
    element.setAttribute('aria-pressed', 'false');
  }
  
  // Ensure there's a focus style and keyboard accessibility
  if (!element.hasAttribute('tabindex')) {
    element.setAttribute('tabindex', '0');
  }
};

/**
 * Initialize button click effects for all CTA buttons on the page
 */
export const initializeButtonClickEffects = () => {
  // Select all buttons and interactive elements
  const buttons = document.querySelectorAll('.cosmic-btn, .cosmic-btn-secondary, [role="button"], .btn, a.celestial-cta, .primary-cta');
  
  buttons.forEach(button => {
    if (!(button instanceof HTMLElement)) return;
    
    // Add appropriate ARIA attributes for accessibility
    addAccessibilityAttributes(button);
    
    // Add click/touch event listeners
    button.addEventListener('click', (e) => {
      // Apply ripple animation
      applyRippleEffect(e as MouseEvent, button);
      
      // Apply haptic feedback on mobile
      applyHapticFeedback();
      
      // Update aria-pressed state temporarily for buttons
      if (button.hasAttribute('aria-pressed')) {
        button.setAttribute('aria-pressed', 'true');
        
        // Reset aria-pressed after animation completes
        setTimeout(() => {
          button.setAttribute('aria-pressed', 'false');
        }, 400);
      }
    });
    
    button.addEventListener('touchstart', (e) => {
      applyRippleEffect(e as TouchEvent, button);
      applyHapticFeedback();
    }, { passive: true });
    
    // Also handle keyboard events for accessibility
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
    });
  });
};

export default initializeButtonClickEffects;