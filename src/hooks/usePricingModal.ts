import { useEffect, useState, useCallback } from 'react';

const MODAL_SHOWN_KEY = 'pricing_modal_shown';
const SCROLL_THRESHOLD = 800; // Adjust based on hero section height

export const usePricingModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [canShowModal, setCanShowModal] = useState(false);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    localStorage.setItem(MODAL_SHOWN_KEY, 'true');
  }, []);

  useEffect(() => {
    const hasShownModal = localStorage.getItem(MODAL_SHOWN_KEY) === 'true';
    if (hasShownModal) return;

    let scrollTimeout: NodeJS.Timeout;
    const pricingSection = document.getElementById('services');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && canShowModal) {
            setIsModalOpen(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (pricingSection) {
      observer.observe(pricingSection);
    }

    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (window.scrollY > SCROLL_THRESHOLD) {
          setCanShowModal(true);
        }
      }, 200);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [canShowModal]);

  return { isModalOpen, closeModal };
};

export default usePricingModal;