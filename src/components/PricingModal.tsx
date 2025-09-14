import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen && !isAnimating) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-modal-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      
      <div 
        ref={modalRef}
        className={`relative bg-background-dark/95 backdrop-blur-lg rounded-xl border border-purple-500/30 shadow-2xl max-w-lg w-full transform transition-all duration-300 ${
          isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
        }`}
      >
        <div className="p-6">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <h3 id="pricing-modal-title" className="text-2xl font-bold mb-4 cosmic-gradient-text">
            Special Offer!
          </h3>
          
          <p className="text-lg text-gray-300 mb-6">
            Get 30% off any plan when you sign up today! This offer is exclusive to new customers.
          </p>

          <div className="bg-purple-500/10 rounded-lg p-4 mb-6 border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-400 mb-2">30% OFF</div>
            <p className="text-sm text-gray-300">
              Limited time offer. Use code <span className="font-mono bg-purple-500/20 px-2 py-1 rounded">SPECIAL30</span> at checkout.
            </p>
          </div>

          <button 
            onClick={onClose}
            className="w-full cosmic-btn cosmic-glow py-4"
          >
            Claim Your Discount
          </button>
          
          <p className="text-center text-sm text-gray-400 mt-4">
            *Terms and conditions apply
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;