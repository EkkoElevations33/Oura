import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useModal } from '../context/ModalContext';

interface ServicePricingGridItemProps {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  mostPopular?: boolean;
  callToAction: string;
}

const ServicePricingGridItem: React.FC<ServicePricingGridItemProps> = ({
  name,
  description,
  price,
  period,
  features,
  mostPopular = false,
  callToAction
}) => {
  const { openTrialModal } = useModal();

  return (
    <div 
      className={`relative overflow-hidden rounded-xl transition-all duration-500 
        ${mostPopular 
          ? 'bg-gradient-to-b from-purple-900/30 to-background-dark/90 border-2 border-purple-500/50 transform hover:scale-105' 
          : 'bg-white/5 border border-purple-500/20 transform hover:scale-[1.02]'
        }`}
    >
      {mostPopular && (
        <div className="absolute top-0 right-0">
          <div className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg">
            Most Popular
          </div>
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        <p className="text-gray-300 mb-6">{description}</p>
        
        <div className="mb-6">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-gray-400 ml-2">{period}</span>
        </div>
        
        <ul className="space-y-3 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        
        <button 
          onClick={openTrialModal}
          className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center
            ${mostPopular 
              ? 'cosmic-btn cosmic-glow text-white' 
              : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
        >
          {callToAction}
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default ServicePricingGridItem;