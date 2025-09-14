import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useModal } from '../context/ModalContext';

interface PricingPopupProps {
  isVisible: boolean;
  onClose: () => void;
}

const PricingPopup: React.FC<PricingPopupProps> = ({ isVisible, onClose }) => {
  const { openTrialModal } = useModal();

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-6 right-6 max-w-sm z-50 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-popup-title"
    >
      <div className="bg-gradient-to-r from-purple-900/90 to-indigo-900/90 backdrop-blur-lg rounded-lg border border-purple-500/30 shadow-xl p-6">
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        <h3 id="pricing-popup-title" className="text-xl font-bold mb-3">
          🚀 Special Website Package
        </h3>

        <p className="text-gray-300 mb-4">
          Get a professional website built with our AI-powered platform at an exclusive rate. Limited time offer!
        </p>

        <div className="bg-purple-500/20 rounded-lg p-3 mb-4">
          <div className="text-2xl font-bold text-white mb-1">$324.99</div>
          <div className="text-sm text-purple-300">Complete Website Package</div>
        </div>

        <button 
          onClick={() => {
            openTrialModal();
            onClose();
          }}
          className="w-full cosmic-btn cosmic-glow py-3 flex items-center justify-center"
        >
          Start Building Now
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>

        <p className="text-center text-xs text-gray-400 mt-3">
          *One-time payment, includes all features
        </p>
      </div>
    </div>
  );
};

export default PricingPopup