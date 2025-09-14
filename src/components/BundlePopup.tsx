import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, Rocket, Star, Shield, Zap, Timer, Lock } from 'lucide-react';
import { useModal } from '../context/ModalContext';

interface BundlePopupProps {
  isVisible: boolean;
  onClose: () => void;
}

const BundlePopup: React.FC<BundlePopupProps> = ({ isVisible, onClose }) => {
  const { openTrialModal } = useModal();
  const [countdown, setCountdown] = useState({
    days: 3,
    hours: 14,
    minutes: 37
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
        }
        clearInterval(timer);
        return prev;
      });
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  const regularPrice = 1524.97; // Sum of individual service prices
  const bundlePrice = 1067.48; // Discounted price
  const savings = regularPrice - bundlePrice;

  return (
    <div 
      className="fixed bottom-0 right-0 max-w-lg m-6 z-50 animate-slideUp"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bundle-popup-title"
    >
      <div className="relative bg-gradient-to-br from-background-dark/95 to-background-dark/90 backdrop-blur-xl rounded-xl border border-purple-500/30 shadow-2xl overflow-hidden">
        {/* Cosmic Ray Effect */}
        <div className="absolute inset-0 cosmic-rays opacity-20"></div>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        {/* Content Container */}
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start mb-4">
            <div className="mr-4 relative">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Rocket className="w-6 h-6 text-purple-400" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background-dark"></div>
            </div>
            <div>
              <h3 
                id="bundle-popup-title" 
                className="text-2xl font-bold mb-1 font-space cosmic-gradient-text"
              >
                🚀 BLAST OFF WITH OUR ALL-IN-ONE BUNDLE
              </h3>
              <p className="text-purple-300 font-medium">
                Save Big When You Bundle All 3 Premium Services
              </p>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-purple-500/10 rounded-lg p-4 mb-6 border border-purple-500/20">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-400 line-through">${regularPrice.toFixed(2)}</span>
              <div className="px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm">
                Save ${savings.toFixed(2)}
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-2">
              ${bundlePrice.toFixed(2)}
            </div>
            <div className="flex items-center text-sm text-purple-300">
              <Timer className="w-4 h-4 mr-1" />
              <span>
                Offer ends in: {countdown.days}d {countdown.hours}h {countdown.minutes}m
              </span>
            </div>
          </div>

          {/* Service Features */}
          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <Star className="w-5 h-5 text-purple-400 mr-3 mt-1" />
              <div>
                <h4 className="font-medium text-white">Professional Website</h4>
                <p className="text-sm text-gray-300">Custom-designed, AI-optimized web presence</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Shield className="w-5 h-5 text-purple-400 mr-3 mt-1" />
              <div>
                <h4 className="font-medium text-white">24/7 AI Support</h4>
                <p className="text-sm text-gray-300">Intelligent chatbot with human backup</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Zap className="w-5 h-5 text-purple-400 mr-3 mt-1" />
              <div>
                <h4 className="font-medium text-white">Virtual Reception</h4>
                <p className="text-sm text-gray-300">Professional call handling & scheduling</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <button 
            onClick={() => {
              openTrialModal();
              onClose();
            }}
            className="w-full cosmic-btn cosmic-glow text-lg py-4 mb-3 group"
          >
            Launch My Bundle - Save Now!
            <ArrowRight className="inline-block ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Trust Badges */}
          <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
            <span className="flex items-center">
              <Shield className="w-4 h-4 mr-1" />
              Money-back guarantee
            </span>
            <span className="flex items-center">
              <Lock className="w-4 h-4 mr-1" />
              Secure checkout
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundlePopup;