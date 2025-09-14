import React from 'react';
import { CheckCircle, X, ArrowRight, Star } from 'lucide-react';
import CustomDropdown from './CustomDropdown';

interface Feature {
  name: string;
  included: boolean;
}

interface PricingTierProps {
  name: string;
  description: string;
  price: string;
  period: string;
  features: Feature[] | string[];
  mostPopular?: boolean;
  ctaText?: string;
  onSelect: () => void;
  options?: Array<{ value: string; label: string }>;
  selectedOption?: string;
  onOptionChange?: (value: string) => void;
}

const PricingTier: React.FC<PricingTierProps> = ({
  name,
  description,
  price,
  period,
  features,
  mostPopular = false,
  ctaText = "Get Started",
  onSelect,
  options,
  selectedOption,
  onOptionChange
}) => {
  return (
    <div
      className={`relative rounded-xl overflow-hidden transition-all duration-500 h-full flex flex-col ${
        mostPopular
          ? 'bg-gradient-to-b from-purple-900/40 to-background-dark/90 border-2 border-purple-500 transform hover:scale-[1.03] shadow-lg shadow-purple-500/20'
          : 'bg-white/5 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 hover:translate-y-[-5px]'
      }`}
    >
      {mostPopular && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg transform rotate-[2deg] origin-top-right z-20">
            Most Popular
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-xl font-bold mb-2 text-white flex items-center">
            {mostPopular && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-2" />}
            {name}
          </h3>
          <p className="text-gray-300 text-sm mb-4">{description}</p>
          
          {/* Price */}
          <div className="flex items-baseline mb-2">
            <span className="text-3xl font-bold text-white">{price}</span>
            <span className="text-gray-400 ml-1">/{period}</span>
          </div>
        </div>

        {/* Dropdown (if options provided) */}
        {options && onOptionChange && (
          <div className="mb-6">
            <CustomDropdown
              options={options}
              value={selectedOption || ''}
              onChange={onOptionChange}
              className="z-40"
            />
          </div>
        )}

        {/* Features */}
        <div className="mb-6 flex-1">
          <ul className="space-y-3">
            {features.map((feature, index) => {
              // Check if feature is a string or an object
              const isIncluded = typeof feature === 'string' ? true : feature.included;
              const featureName = typeof feature === 'string' ? feature : feature.name;
              
              return (
                <li key={index} className="flex items-start">
                  {isIncluded ? (
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  ) : (
                    <X className="w-5 h-5 text-gray-500 mr-2 flex-shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${isIncluded ? 'text-gray-200' : 'text-gray-400'}`}>
                    {featureName}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={onSelect}
          className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center ${
            mostPopular
              ? 'cosmic-btn cosmic-glow text-white'
              : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          {ctaText}
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default PricingTier;