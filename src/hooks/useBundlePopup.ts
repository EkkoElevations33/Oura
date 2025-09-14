import { useEffect, useState } from 'react';

const SESSION_KEY = 'bundle_popup_shown';

export const useBundlePopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasShownPopup = sessionStorage.getItem(SESSION_KEY);
    if (hasShownPopup) return;

    const targetSection = document.getElementById('create-perfect-solution');
    
    if (targetSection) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // Delay popup appearance for better UX
            setTimeout(() => {
              setShowPopup(true);
              sessionStorage.setItem(SESSION_KEY, 'true');
            }, 1000);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(targetSection);
      return () => observer.disconnect();
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  return { showPopup, closePopup };
};

export default useBundlePopup;