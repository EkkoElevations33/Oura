/**
 * Advanced Button Effects Utility
 * Provides animations and interactions for cosmic-themed buttons
 */

// Track if Web Audio API is available and initialized
let audioContext: AudioContext | null = null;

// Initialize audio context on first user interaction
const initAudio = () => {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported in this browser');
    }
  }
};

/**
 * Apply ripple effect to button from a specific point
 * @param event - MouseEvent or TouchEvent that triggered the effect
 * @param element - The button element to apply the effect to
 */
export const applyRippleEffect = (event: MouseEvent | TouchEvent, element: HTMLElement) => {
  // Get button position and dimensions
  const rect = element.getBoundingClientRect();
  const buttonWidth = rect.width;
  const buttonHeight = rect.height;
  
  // Get click position relative to button
  const x = event instanceof MouseEvent 
    ? event.clientX - rect.left 
    : event.touches[0].clientX - rect.left;
    
  const y = event instanceof MouseEvent 
    ? event.clientY - rect.top 
    : event.touches[0].clientY - rect.top;
  
  // Create ripple element
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  
  // Set size to cover button (use the larger dimension)
  const size = Math.max(buttonWidth, buttonHeight) * 2;
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  
  // Add to button
  element.appendChild(ripple);
  
  // Remove after animation completes
  setTimeout(() => {
    ripple.remove();
  }, 600);
};

/**
 * Play ethereal sound effect on button interaction
 * @param type - Type of sound to play ('click', 'hover', or 'success')
 * @param volume - Volume of the sound (0 to 1)
 */
export const playButtonSound = (type: 'click' | 'hover' | 'success', volume = 0.2) => {
  if (!audioContext) {
    initAudio();
    if (!audioContext) return; // Exit if initialization failed
  }
  
  // Create audio components
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  // Connect nodes
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // Set volume
  gainNode.gain.value = volume;
  
  // Configure sound based on type
  switch (type) {
    case 'click':
      // Short bright click
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.1);
      gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.1);
      break;
      
    case 'hover':
      // Subtle hover tone
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
      gainNode.gain.setValueAtTime(volume * 0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.2);
      break;
      
    case 'success':
      // Success chord - two rising tones
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(900, audioContext.currentTime + 0.1);
      gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.3);
      
      // Add second tone with delay
      setTimeout(() => {
        if (!audioContext) return;
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(900, audioContext.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
        gain2.gain.setValueAtTime(volume, audioContext.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
        osc2.start();
        osc2.stop(audioContext.currentTime + 0.4);
      }, 100);
      break;
  }
};

/**
 * Track mouse position for position-aware button effects
 * @param event - MouseEvent from mousemove
 * @param element - The button element to update
 */
export const trackMousePosition = (event: MouseEvent, element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  const x = event.clientX - rect.left; // x position within the element
  const y = event.clientY - rect.top;  // y position within the element
  
  // Update CSS custom properties with the mouse position
  element.style.setProperty('--x', x.toString());
  element.style.setProperty('--y', y.toString());
};

/**
 * Initialize all button effects on the page
 */
export const initButtonEffects = () => {
  // Get all buttons with cosmic effects
  const buttons = document.querySelectorAll('.cosmic-btn, .cosmic-btn-secondary');
  
  buttons.forEach(button => {
    if (!(button instanceof HTMLElement)) return;
    
    // Add position tracking for position-aware effects
    if (button.classList.contains('btn-position-aware') || 
        button.classList.contains('cosmic-stardust') ||
        button.classList.contains('stellar')) {
      button.addEventListener('mousemove', (e) => {
        trackMousePosition(e, button);
      });
    }
    
    // Add ripple effect on click for ripple buttons
    if (button.classList.contains('cosmic-btn-ripple')) {
      button.addEventListener('click', (e) => {
        applyRippleEffect(e, button);
      });
      
      // Also handle touch events for mobile
      button.addEventListener('touchstart', (e) => {
        applyRippleEffect(e, button);
      }, { passive: true });
    }
    
    // Add hover sound effect
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      button.addEventListener('mouseenter', () => {
        playButtonSound('hover', 0.1);
      });
      
      button.addEventListener('click', () => {
        playButtonSound('click', 0.2);
      });
    }
  });
};

/**
 * Apply advanced particle effect to a specific button
 * @param element - The button element to apply the effect to
 */
export const applyParticleEffect = (element: HTMLElement) => {
  // Number of particles to create
  const particleCount = 20;
  
  for (let i = 0; i < particleCount; i++) {
    // Create particle element
    const particle = document.createElement('span');
    particle.className = 'cosmic-particle';
    
    // Random size
    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position around the button
    const rect = element.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Random starting position near the center
    particle.style.left = `${centerX + (Math.random() - 0.5) * 20}px`;
    particle.style.top = `${centerY + (Math.random() - 0.5) * 20}px`;
    
    // Random colors
    const hue = Math.floor(Math.random() * 60) + 260; // Purple/blue range
    particle.style.backgroundColor = `hsla(${hue}, 100%, 70%, ${Math.random() * 0.5 + 0.5})`;
    
    // Set animation properties
    const angle = Math.random() * Math.PI * 2; // Random angle
    const distance = 30 + Math.random() * 50; // Random distance
    const duration = 500 + Math.random() * 1000; // Random duration
    
    // Calculate end position
    const endX = centerX + Math.cos(angle) * distance;
    const endY = centerY + Math.sin(angle) * distance;
    
    // Apply animation with JavaScript for more control
    particle.animate([
      { 
        opacity: 1,
        transform: 'scale(1)'
      },
      { 
        opacity: 0,
        transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`
      }
    ], {
      duration,
      easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)'
    });
    
    // Add to button
    element.appendChild(particle);
    
    // Remove after animation
    setTimeout(() => {
      if (element.contains(particle)) {
        element.removeChild(particle);
      }
    }, duration);
  }
};

// Export a default function to initialize everything
export default function initializeAll() {
  // Initialize when DOM is loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initButtonEffects);
  } else {
    initButtonEffects();
  }
  
  // Initialize audio context on first user interaction
  document.addEventListener('click', initAudio, { once: true });
}