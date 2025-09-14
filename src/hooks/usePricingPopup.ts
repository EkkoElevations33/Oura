import { useEffect, useState } from 'react';

const SESSION_KEY = 'pricing_popup_shown';

export const usePricingPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasShownPopup = sessionStorage.getItem(SESSION_KEY);
    if (hasShownPopup) return;

    let heroObserver: IntersectionObserver;
    let pricingObserver: IntersectionObserver;
    let isHeroOutOfView = false;

    const heroSection = document.getElementById('hero');
    const pricingSection = document.getElementById('services');

    if (heroSection && pricingSection) {
      // Observer for hero section
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) {
            isHeroOutOfView = true;
          }
        },
        { threshold: 0 }
      );

      // Observer for pricing section
      pricingObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && isHeroOutOfView) {
            setShowPopup(true);
            sessionStorage.setItem(SESSION_KEY, 'true');
            
            // Cleanup observers once popup is triggered
            heroObserver.disconnect();
            pricingObserver.disconnect();
          }
        },
        { threshold: 0.2 }
      );

      heroObserver.observe(heroSection);
      pricingObserver.observe(pricingSection);
    }

    return () => {
      if (heroObserver) heroObserver.disconnect();
      if (pricingObserver) pricingObserver.disconnect();
    };
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  return { showPopup, closePopup };
};