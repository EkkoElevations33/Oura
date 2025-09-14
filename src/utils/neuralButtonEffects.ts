/**
 * Neural Advantage Button Effects
 * Creates interactive particle and hover effects for the Neural Advantage button
 */

/**
 * Create and animate a single stardust particle
 */
const createStardustParticle = (
  container: HTMLElement,
  startX: number, 
  startY: number,
  buttonRect: DOMRect
) => {
  // Create particle element
  const particle = document.createElement('div');
  particle.className = 'stardust-particle';
  
  // Random particle properties
  const size = 3 + Math.random() * 4;
  
  // Generate colors in the purple range for theme consistency
  const hue = 270 + Math.random() * 60; // Purple range (270-330)
  const lightness = 70 + Math.random() * 20; // Brighter colors (70-90%)
  const alpha = 0.8 + Math.random() * 0.2; // High opacity (0.8-1.0)
  
  // Random direction and distance
  const angle = Math.random() * Math.PI * 2;
  const distance = 40 + Math.random() * 80;
  const endXVal = Math.cos(angle) * distance;
  const endYVal = Math.sin(angle) * distance;
  
  // Random animation duration between 0.7 and 1.5 seconds
  const duration = 700 + Math.random() * 800;
  
  // Set particle styles
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${startX}px`;
  particle.style.top = `${startY}px`;
  particle.style.backgroundColor = `hsla(${hue}, 100%, ${lightness}%, ${alpha})`;
  particle.style.boxShadow = `0 0 ${size * 2}px ${size}px hsla(${hue}, 100%, 60%, 0.4)`;
  
  // Set CSS variables for the animation
  particle.style.setProperty('--x', `${startX}px`);
  particle.style.setProperty('--y', `${startY}px`);
  particle.style.setProperty('--end-x', `${endXVal}px`);
  particle.style.setProperty('--end-y', `${endYVal}px`);
  
  // Set animation properties
  particle.style.animation = `neural-float ${duration}ms ease-out forwards`;
  
  // Add to container
  container.appendChild(particle);
  
  // Remove particle after animation completes
  setTimeout(() => {
    if (container.contains(particle)) {
      container.removeChild(particle);
    }
  }, duration);
};

/**
 * Create a burst of stardust particles from a specific position
 */
export const createStardustBurst = (
  container: HTMLElement,
  x: number,
  y: number,
  count = 15,
  buttonRect: DOMRect
) => {
  // Create multiple particles for the burst effect
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      if (container.isConnected) {
        createStardustParticle(container, x, y, buttonRect);
      }
    }, i * 5); // Stagger particle creation
  }
};

/**
 * Initialize magnetic hover effect for a button
 */
export const initMagneticEffect = (button: HTMLElement) => {
  if (!button) return;
  
  // Make sure it has the magnetic class
  button.classList.add('neural-magnetic');
  
  // Track mouse movement for magnetic effect
  const handleMouseMove = (e: MouseEvent) => {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from mouse to center
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    
    // Normalize and limit movement (10px max)
    const maxMove = 10;
    const moveX = (distX / rect.width) * maxMove;
    const moveY = (distY / rect.height) * maxMove;
    
    // Apply movement with subtle rotation
    button.style.transform = `perspective(800px) rotateX(${-moveY * 0.5}deg) rotateY(${moveX * 0.5}deg) translateX(${moveX * 0.3}px) translateY(${moveY * 0.3}px)`;
  };
  
  // Reset position when mouse leaves
  const handleMouseLeave = () => {
    button.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateX(0) translateY(0)';
  };
  
  // Add event listeners
  button.addEventListener('mousemove', handleMouseMove);
  button.addEventListener('mouseleave', handleMouseLeave);
};

/**
 * Initialize the neural advantage button effects
 */
export const initNeuralButtonEffects = () => {
  // Find all neural advantage buttons
  const buttons = document.querySelectorAll('.neural-button-stardust');
  
  buttons.forEach(button => {
    if (!(button instanceof HTMLElement)) return;
    
    // Create container for particles if not already there
    let container = button.querySelector('.stardust-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'stardust-container';
      button.appendChild(container);
    }
    
    // Add hover effect
    button.addEventListener('mouseenter', (e) => {
      const rect = button.getBoundingClientRect();
      // Only add particles if button is not disabled
      if (!button.hasAttribute('disabled') && !button.classList.contains('disabled')) {
        for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            // Check if container is still in the DOM
            if (container && container.isConnected) {
              const randomX = Math.random() * rect.width;
              const randomY = Math.random() * rect.height;
              createStardustBurst(
                container as HTMLElement, 
                randomX, 
                randomY, 
                5, 
                rect
              );
            }
        }, i * 100);
        }
      }
    });
    
    // Add click effect
    button.addEventListener('click', (e) => {
      // Only add particles if button is not disabled
      if (button.hasAttribute('disabled') || button.classList.contains('disabled')) {
        return;
      }
      
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      createStardustBurst(
        container as HTMLElement, 
        x, 
        y, 
        20, 
        rect
      );
    });
    
    // Initialize magnetic effect if desired
    if (button.classList.contains('neural-magnetic')) {
      initMagneticEffect(button);
    }
  });
};

export default {
  initNeuralButtonEffects,
  createStardustBurst
};