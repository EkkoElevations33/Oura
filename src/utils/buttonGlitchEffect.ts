/**
 * Button Glitch Effect
 * Applies a digital glitch animation to buttons on click
 * Handles the DOM manipulation, animation timing, and cleanup
 */

// Optional: Sound effect for the glitch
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

// Play a glitch sound effect
const playGlitchSound = () => {
  if (!audioContext) return;
  
  try {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Configure sound
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(120, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(30, audioContext.currentTime + 0.2);
    
    // Volume envelope
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    // Play and stop
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (e) {
    console.warn('Error playing glitch sound', e);
  }
};

/**
 * Apply glitch effect to a button element
 * @param buttonElement - The HTML button element to apply the effect to
 */
export const applyGlitchEffect = (buttonElement: HTMLElement) => {
  // Don't apply if already glitching or button is disabled
  if (buttonElement.classList.contains('btn-glitch-active') || 
      buttonElement.hasAttribute('disabled')) {
    return;
  }
  
  // Initialize audio on first interaction
  initAudio();
  
  // Play sound effect (optional)
  playGlitchSound();
  
  // Set data attribute for pseudo-elements
  const buttonText = buttonElement.innerText || '';
  buttonElement.setAttribute('data-text', buttonText);
  
  // Add activating class first (for smoother transition)
  buttonElement.classList.add('btn-glitch-activating');
  
  // Add active class to trigger animations
  buttonElement.classList.add('btn-glitch-active');
  
  // Clean up after animation completes
  const timeoutId = window.setTimeout(() => {
    if (!buttonElement) return;

    buttonElement.classList.remove('btn-glitch-active', 'btn-glitch-activating');
    buttonElement.removeAttribute('data-text');
    
  }, 400); // Match CSS animation duration
  
  // Return the timeout ID so it can be cleared if needed
  return timeoutId;
};

/**
 * Initialize the glitch effect on all buttons in the document
 */
export const initButtonGlitchEffect = () => {
  document.addEventListener('click', (event) => {
    // Check if clicked element is a button or has button-like role
    const target = event.target as HTMLElement;
    const button = target.closest('button, [role="button"], .cosmic-btn, .cosmic-btn-secondary');
    
    if (button instanceof HTMLElement) {
      applyGlitchEffect(button);
    }
  });
};

export default initButtonGlitchEffect;