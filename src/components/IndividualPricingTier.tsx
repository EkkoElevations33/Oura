import React from 'react';
import { CheckCircle, ArrowRight, Shield, Zap, Clock } from 'lucide-react';
import CustomDropdown from './CustomDropdown';
import { useModal } from '../context/ModalContext';

interface IndividualPricingTierProps {
  tierName: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  options?: { value: string; label: string; price: number }[];
  selectedOption?: string;
  onOptionChange?: (option: string) => void;
}

const IndividualPricingTier: React.FC<IndividualPricingTierProps> = ({
  tierName,
  price,
  description,
  features,
  popular = false,
  options,
  selectedOption,
  onOptionChange
}) => {
  const { openTrialModal } = useModal();
  
  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };
  
  // Get current price (either direct or from selected option)
  const getCurrentPrice = (): number => {
    if (options && selectedOption) {
      const option = options.find(opt => opt.value === selectedOption);
      return option ? option.price : price;
    }
    return price;
  };
  
  // Generate dropdown options
  const dropdownOptions = options?.map(option => ({
    value: option.value,
    label: `${option.value.charAt(0).toUpperCase() + option.value.slice(1)}: ${formatCurrency(option.price)}/month`
  }));

  return (
    <div 
      className={`relative rounded-xl overflow-hidden transition-all duration-500 ${
        popular 
          ? 'bg-gradient-to-b from-purple-900/40 to-background-dark/90 border-2 border-purple-500 transform scale-105 shadow-lg shadow-purple-500/20' 
          : 'bg-white/5 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 hover:translate-y-[-5px]'
      }`}
    >
      {popular && (
        <div className="absolute top-0 right-0">
          <div className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg">
            Most Popular
          </div>
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{tierName}</h3>
        <p className="text-gray-300 mb-6 h-12">{description}</p>
        
        {/* Pricing with Dropdown */}
        {options && onOptionChange ? (
          <div className="mb-6 space-y-4">
            <div className="mb-2">
              <CustomDropdown
                options={dropdownOptions || []}
                value={selectedOption || ''}
                onChange={onOptionChange}
                className="z-40"
              />
            </div>
            <div className="text-xl font-bold text-white">
              {formatCurrency(getCurrentPrice())}<span className="text-gray-400 text-base font-normal">/month</span>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <div className="text-3xl font-bold text-white">
              {formatCurrency(price)}<span className="text-gray-400 text-base font-normal ml-1">/month</span>
            </div>
          </div>
        )}
        
        {/* Features List */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
        
        {/* CTA Button */}
        <button 
          onClick={openTrialModal}
          className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center ${
            popular 
              ? 'cosmic-btn cosmic-glow text-white' 
              : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          Get Started
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default IndividualPricingTier;