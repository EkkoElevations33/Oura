/**
 * Micro-Interactions JavaScript Controller
 * Handles dynamic micro-interactions that require JavaScript logic
 */

/**
 * Initialize magnetic cursor attraction for specified elements
 * @param selector - CSS selector for elements to make magnetic
 * @param attractionRadius - Distance in pixels for magnetic effect
 * @param attractionStrength - Strength of the magnetic pull (0-1)
 */
export const initMagneticElements = (
  selector: string = '.magnetic-element',
  attractionRadius: number = 100,
  attractionStrength: number = 0.3
) => {
  const elements = document.querySelectorAll(selector);
  
  elements.forEach(element => {
    if (!(element instanceof HTMLElement)) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      if (distance < attractionRadius) {
        const attraction = (attractionRadius - distance) / attractionRadius;
        const moveX = deltaX * attraction * attractionStrength;
        const moveY = deltaY * attraction * attractionStrength;
        
        element.style.setProperty('--mouse-x', `${moveX}px`);
        element.style.setProperty('--mouse-y', `${moveY}px`);
        element.classList.add('attracted');
      } else {
        element.style.setProperty('--mouse-x', '0px');
        element.style.setProperty('--mouse-y', '0px');
        element.classList.remove('attracted');
      }
    };
    
    const handleMouseLeave = () => {
      element.style.setProperty('--mouse-x', '0px');
      element.style.setProperty('--mouse-y', '0px');
      element.classList.remove('attracted');
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
  });
};

/**
 * Trigger elastic button press animation
 * @param button - Button element to animate
 */
export const triggerElasticPress = (button: HTMLElement) => {
  // Add ripple effect
  button.classList.add('ripple-active');
  
  // Remove class after animation
  setTimeout(() => {
    button.classList.remove('ripple-active');
  }, 400);
};

/**
 * Initialize staggered list animations
 * @param containerSelector - Selector for the list container
 * @param itemSelector - Selector for individual list items
 * @param staggerDelay - Delay between item animations in ms
 */
export const initStaggeredList = (
  containerSelector: string,
  itemSelector: string = '.list-item',
  staggerDelay: number = 100
) => {
  const containers = document.querySelectorAll(containerSelector);
  
  containers.forEach(container => {
    const items = container.querySelectorAll(itemSelector);
    
    // Set initial state
    items.forEach((item, index) => {
      if (item instanceof HTMLElement) {
        item.style.transitionDelay = `${index * staggerDelay}ms`;
      }
    });
    
    // Trigger animation
    const triggerAnimation = () => {
      container.classList.add('animate');
    };
    
    // Use Intersection Observer for scroll-triggered animations
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    
    observer.observe(container);
  });
};

/**
 * Create and show slide notification
 * @param message - Notification message
 * @param type - Notification type ('success', 'error', 'info')
 * @param duration - How long to show notification (ms)
 */
export const showSlideNotification = (
  message: string,
  type: 'success' | 'error' | 'info' = 'info',
  duration: number = 3000
) => {
  const notification = document.createElement('div');
  notification.className = `slide-notification ${type} fixed top-4 right-4 z-50 px-6 py-4 rounded-lg text-white shadow-lg`;
  
  // Set background based on type
  const backgrounds = {
    success: 'bg-green-600',
    error: 'bg-red-600', 
    info: 'bg-blue-600'
  };
  
  notification.classList.add(backgrounds[type]);
  notification.textContent = message;
  
  // Add to document
  document.body.appendChild(notification);
  
  // Show notification
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Hide and remove notification
  setTimeout(() => {
    notification.classList.add('hide');
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 250);
  }, duration);
};

/**
 * Initialize liquid fill button animation
 * @param button - Button element
 * @param duration - Fill duration in ms
 */
export const triggerLiquidFill = (button: HTMLElement, duration: number = 2000) => {
  button.classList.add('filling');
  
  // Remove class after animation
  setTimeout(() => {
    button.classList.remove('filling');
    button.classList.add('micro-bounce', 'success');
    
    // Remove success state
    setTimeout(() => {
      button.classList.remove('micro-bounce', 'success');
    }, 600);
  }, duration);
};

/**
 * Initialize all micro-interactions
 */
export const initAllMicroInteractions = () => {
  // Initialize magnetic elements
  initMagneticElements('.magnetic-element', 80, 0.4);
  
  // Initialize staggered lists
  initStaggeredList('.staggered-list');
  
  // Add click handlers for elastic buttons
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const elasticButton = target.closest('.elastic-button');
    
    if (elasticButton instanceof HTMLElement) {
      triggerElasticPress(elasticButton);
    }
  });
  
  // Initialize accordion functionality
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const accordionHeader = target.closest('.accordion-header');
    
    if (accordionHeader instanceof HTMLElement) {
      const accordion = accordionHeader.closest('.smooth-accordion');
      if (accordion) {
        accordion.classList.toggle('expanded');
      }
    }
  });
  
  console.log('Micro-interactions initialized');
};

export default {
  initMagneticElements,
  triggerElasticPress,
  initStaggeredList,
  showSlideNotification,
  triggerLiquidFill,
  initAllMicroInteractions
};