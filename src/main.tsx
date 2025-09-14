import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import './styles/typography.css';
import './styles/icons.css';
import './styles/pricing.css';
import './styles/buttons.css';
import './styles/forms.css';
import './styles/headline-effects.css';
import './styles/button-glitch.css';
import './styles/animations.css';
import './styles/cosmic-button-effects.css';
import './styles/button-stack.css';
import './styles/hero-animations.css';
import './styles/shooting-stars.css';
import './styles/futuristic-cursor.css';
import './styles/global.css';
import './styles/animations/money-particles.css';
import './styles/cursor.css';
import './styles/shooting-stars-enhanced.css';
import './styles/button-effects.css';
import './styles/button-click-animations.css';
import './styles/chatbot.css';
import './styles/ai-chat-call.css';
import './styles/collapsible-cards.css';
import './styles/enhanced-button.css';
import './styles/enhanced-cursor.css';

// Import performance monitoring
import { initWebVitalsReporting } from './utils/webVitalsMonitoring';
import { preloadCriticalImages } from './utils/imageOptimization';

// Import and initialize the button effects
import initButtonGlitchEffect from './utils/buttonGlitchEffect';
import initializeAll from './utils/buttonEffects';
import { initializeButtonClickEffects } from './utils/buttonClickEffects';
import { initNeuralButtonEffects } from './utils/neuralButtonEffects';
import { testWebhookConnection } from './utils/neuralWebhookService';
import { initAllMicroInteractions } from './utils/microInteractions';
import { initializeCursorClickEffects } from './utils/cursorUtils';
import './styles/neural-advantage-button.css';
// Initialize button click effects for collapsible sections
const initializeCollapsibleSections = () => {
  document.addEventListener('click', (e) => {
    const target = e.target as Element;
    const header = target.closest('[aria-controls]');
    
    if (header && header.getAttribute('aria-expanded') === 'false') {
      // Add touch ripple effect
      const ripple = document.createElement('div');
      ripple.className = 'touch-ripple';
      
      const rect = header.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.animation = 'ripple-animation 0.6s ease-out forwards';
      
      const rippleContainer = header.querySelector('.ripple-container') || header;
      rippleContainer.appendChild(ripple);
      
      // Clean up after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    }
  });
};

// Load fonts for animations
const loadFonts = () => {
  document.documentElement.classList.add('fonts-loading');
  
  // Use FontFace API if available, otherwise fallback to regular loading
  if ('FontFace' in window) {
    Promise.all([
      new FontFace('Montserrat', 'url(https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Hw5aXp-p7K4KLg.woff2)', {
        weight: '600'
      }).load(),
      new FontFace('Playfair Display', 'url(https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtPK-F2qO0g.woff2)', {
        weight: '700'
      }).load()
    ]).then(fonts => {
      fonts.forEach(font => document.fonts.add(font));
      document.documentElement.classList.remove('fonts-loading');
      document.documentElement.classList.add('fonts-loaded');
      console.log('Custom fonts loaded');
    }).catch(error => {
      console.error('Error loading fonts:', error);
      // Fallback to system fonts
      document.documentElement.classList.remove('fonts-loading');
      document.documentElement.classList.add('fonts-failed');
    });
  } else {
    // Fallback to regular font loading
    setTimeout(() => {
      document.documentElement.classList.remove('fonts-loading');
      document.documentElement.classList.add('fonts-loaded');
    }, 1000);
  }
};

// Preload critical images for LCP optimization
preloadCriticalImages([
  // Add paths to critical images, especially those in the hero section
  '/public/assets/hero-image.jpg',
  '/public/assets/logo.svg'
]);

// Initialize performance monitoring
initWebVitalsReporting();

// Create root element
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Force scroll to top immediately before component mounts
window.scrollTo(0, 0);

// Ensure scroll position is reset after full load
window.addEventListener('load', () => {
  // Force scroll to top with zero timeout to ensure it happens after all rendering
  window.setTimeout(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto'
    });
    console.log('Forced scroll to top after page load');
  }, 0);
  
  // Load fonts after page load
  loadFonts();
});

// Initialize button effects after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Force scroll to top
  window.scrollTo(0, 0);
  
  // Initialize form debugging
  const debugForms = () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      const originalSubmit = form.onsubmit;
      form.onsubmit = function(e) {
        console.log('Form submission detected:', form);
        console.log('Form action:', form.action);
        console.log('Form method:', form.method);
        console.log('Form elements:', form.elements);
        
        // Continue with original handler
        if (originalSubmit) {
          return originalSubmit.call(this, e);
        }
      };
    });
    
    // Debug click events on submit buttons
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        console.log('Submit button clicked:', button);
        console.log('Submit button disabled:', button.hasAttribute('disabled'));
        console.log('Parent form:', button.closest('form'));
      });
    });
  };
  
  // Run form debugging after a short delay to ensure all forms are mounted
  window.setTimeout(debugForms, 1000);
  
  initButtonGlitchEffect();
  initializeAll();
  initializeButtonClickEffects();
  initializeCollapsibleSections();
  initAllMicroInteractions();
  initializeCursorClickEffects();
  
  // Initialize neural button effects
  window.setTimeout(() => {
    initNeuralButtonEffects();
  }, 1000);
  
  // Register service worker for PWA functionality
  // Skip service worker registration in StackBlitz environment
  const isStackBlitz = window.location.hostname.includes('stackblitz') || 
                      window.location.hostname.includes('webcontainer') ||
                      window.location.hostname === 'localhost' && window.location.port === '5173';
  
  if ('serviceWorker' in navigator && !isStackBlitz) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('Service Worker registered with scope:', registration.scope);
        })
        .catch(error => {
          console.error('Service Worker registration failed:', error);
        });
    });
  }
});