import React, { useState, useEffect } from 'react';
import VIPNewsletterSignup from './VIPNewsletterSignup';

interface FloatingNewsletterCTAProps {
  delayInSeconds?: number;
  dismissDuration?: number;
}

/**
 * A floating newsletter signup that appears after a delay
 * or when the user has scrolled to a certain point
 */
const FloatingNewsletterCTA: React.FC<FloatingNewsletterCTAProps> = ({
  delayInSeconds = 20,
  dismissDuration = 7 // days
}) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Check if the user has previously dismissed
    const hasDismissed = localStorage.getItem('newsletter_dismissed');
    if (hasDismissed) {
      const dismissedDate = new Date(hasDismissed);
      const currentDate = new Date();
      const daysSinceDismissed = Math.floor(
        (currentDate.getTime() - dismissedDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      
      // If dismissal period hasn't elapsed, don't show
      if (daysSinceDismissed < dismissDuration) {
        return;
      }
    }
    
    // Check if the user is already subscribed
    const isSubscribed = localStorage.getItem('newsletter_subscribed');
    if (isSubscribed) return;
    
    // Show after scroll or delay
    let scrollTriggered = false;
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight && !scrollTriggered) {
        scrollTriggered = true;
        setIsVisible(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Show after delay regardless of scroll
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delayInSeconds * 1000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [dismissDuration, delayInSeconds]);
  
  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('newsletter_dismissed', new Date().toISOString());
  };
  
  const handleSubscribe = () => {
    localStorage.setItem('newsletter_subscribed', 'true');
  };
  
  if (!isVisible) return null;
  
  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-slideUp">
      <VIPNewsletterSignup 
        onClose={handleClose}
        isFloating={true}
      />
    </div>
  );
};

export default FloatingNewsletterCTA;