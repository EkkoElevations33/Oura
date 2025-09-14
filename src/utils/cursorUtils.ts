/**
 * Cursor Utilities
 * Helper functions for custom cursor interactions and effects
 */

/**
 * Create click effect at cursor position
 * @param x - X position of click
 * @param y - Y position of click
 * @param color - Color of the effect
 */
export const createClickEffect = (
  x: number,
  y: number,
  color: string = '#6366F1'
): void => {
  const effect = document.createElement('div');
  effect.className = 'cursor-click-effect';
  effect.style.left = `${x}px`;
  effect.style.top = `${y}px`;
  effect.style.borderColor = color;
  
  document.body.appendChild(effect);
  
  // Remove after animation completes
  setTimeout(() => {
    if (document.body.contains(effect)) {
      document.body.removeChild(effect);
    }
  }, 600);
};

/**
 * Add magnetic effect to cursor near interactive elements
 * @param cursorX - Current cursor X position
 * @param cursorY - Current cursor Y position
 * @param elementRect - DOMRect of the target element
 * @param magnetStrength - Strength of magnetic attraction (0-1)
 * @returns Adjusted cursor position
 */
export const applyMagneticEffect = (
  cursorX: number,
  cursorY: number,
  elementRect: DOMRect,
  magnetStrength: number = 0.3
): { x: number; y: number } => {
  const elementCenterX = elementRect.left + elementRect.width / 2;
  const elementCenterY = elementRect.top + elementRect.height / 2;
  
  const distance = Math.sqrt(
    Math.pow(cursorX - elementCenterX, 2) + 
    Math.pow(cursorY - elementCenterY, 2)
  );
  
  const magnetRadius = Math.max(elementRect.width, elementRect.height) * 1.5;
  
  if (distance < magnetRadius) {
    const attraction = 1 - (distance / magnetRadius);
    const deltaX = elementCenterX - cursorX;
    const deltaY = elementCenterY - cursorY;
    
    return {
      x: cursorX + (deltaX * attraction * magnetStrength),
      y: cursorY + (deltaY * attraction * magnetStrength)
    };
  }
  
  return { x: cursorX, y: cursorY };
};
/**
 * Calculate the angle between two points in degrees
 * @param currentX - Current X position
 * @param currentY - Current Y position
 * @param prevX - Previous X position
 * @param prevY - Previous Y position
 * @returns Angle in degrees
 */
export const calculateAngle = (
  currentX: number, 
  currentY: number, 
  prevX: number, 
  prevY: number
): number => {
  const dx = currentX - prevX;
  const dy = currentY - prevY;
  
  // Calculate angle in radians and convert to degrees
  // Add 90 degrees to make the spaceship point in the direction of movement
  return Math.atan2(dy, dx) * (180 / Math.PI) + 90;
};

/**
 * Calculate the speed of movement between two points
 * @param currentX - Current X position
 * @param currentY - Current Y position
 * @param prevX - Previous X position
 * @param prevY - Previous Y position
 * @returns Speed value (distance between points)
 */
export const calculateSpeed = (
  currentX: number, 
  currentY: number, 
  prevX: number, 
  prevY: number
): number => {
  const dx = currentX - prevX;
  const dy = currentY - prevY;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Generate a trail particle with randomized properties
 * @param x - X position
 * @param y - Y position
 * @param baseSize - Base size of the particle
 * @param color - Base color of the particle
 * @returns Trail particle object
 */
export const generateTrailParticle = (
  x: number, 
  y: number, 
  baseSize: number,
  color: string = 'rgba(30, 144, 255, 0.8)'
) => {
  // Add some randomness to position, size, and opacity
  return {
    id: Date.now() * Math.random(),
    x: x + (Math.random() * 4 - 2),
    y: y + (Math.random() * 4 - 2),
    opacity: 0.6 + Math.random() * 0.4,
    size: baseSize * (0.6 + Math.random() * 0.4),
    color
  };
};

/**
 * Generate micro-thruster particle for rapid movement effect
 * @param x - X position
 * @param y - Y position
 * @param angle - Angle of movement in degrees
 * @returns Thruster particle object
 */
export const generateThrusterParticle = (
  x: number, 
  y: number, 
  angle: number
) => {
  // Convert angle to radians and adjust for thruster position
  const radians = (angle - 180) * (Math.PI / 180);
  
  // Calculate offset position behind the spacecraft
  const offsetX = Math.cos(radians) * 10;
  const offsetY = Math.sin(radians) * 10;
  
  // Add randomness to the particle
  return {
    id: Date.now() * Math.random(),
    x: x + offsetX + (Math.random() * 6 - 3),
    y: y + offsetY + (Math.random() * 6 - 3),
    opacity: 0.7 + Math.random() * 0.3,
    size: 2 + Math.random() * 4,
    duration: 0.2 + Math.random() * 0.3, // seconds
  };
};

/**
 * Check if the browser supports custom cursors
 * @returns Boolean indicating if cursors are supported
 */
export const isCursorSupported = (): boolean => {
  // Check if touch-only device
  return (window.matchMedia('(pointer: fine)').matches && 
          !window.matchMedia('(pointer: coarse)').matches);
};

/**
 * Check if high performance mode should be used
 * @returns Boolean indicating if high performance mode should be used
 */
export const shouldUseHighPerformanceMode = (): boolean => {
  // Simple check - might be extended with more sophisticated detection
  const userAgent = navigator.userAgent.toLowerCase();
  
  // Check for older browsers or mobile devices
  if (userAgent.includes('msie') || 
      userAgent.includes('trident') || 
      /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)) {
    return true;
  }
  
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  
  return false;
};
/**
 * Initialize enhanced cursor click effects
 */
export const initializeCursorClickEffects = (): void => {
  let isInitialized = false;
  
  if (isInitialized) return;
  
  document.addEventListener('click', (e) => {
    // Only create click effect if custom cursor is active
    if (document.body.style.cursor === 'none' || 
        document.querySelector('.enhanced-cursor-system')) {
      createClickEffect(e.clientX, e.clientY);
    }
  });
  
  // Add magnetic effects to interactive elements
  document.addEventListener('mousemove', (e) => {
    const interactiveElements = document.querySelectorAll(
      'button, a, input, textarea, [role="button"], .interactive'
    );
    
    interactiveElements.forEach(element => {
      if (element instanceof HTMLElement) {
        const rect = element.getBoundingClientRect();
        const adjusted = applyMagneticEffect(e.clientX, e.clientY, rect, 0.2);
        
        // Apply subtle magnetic effect to the element itself
        if (adjusted.x !== e.clientX || adjusted.y !== e.clientY) {
          const deltaX = (adjusted.x - e.clientX) * 0.1;
          const deltaY = (adjusted.y - e.clientY) * 0.1;
          
          element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        } else {
          element.style.transform = '';
        }
      }
    });
  });
  
  isInitialized = true;
};

export default {
  calculateAngle,
  calculateSpeed,
  generateTrailParticle,
  generateThrusterParticle,
  isCursorSupported,
  shouldUseHighPerformanceMode,
  createClickEffect,
  applyMagneticEffect,
  initializeCursorClickEffects
};