import React from 'react';
import { CheckCircle, X, ArrowRight, Shield, Zap, Clock, Users, Brain } from 'lucide-react';
import { useModal } from '../context/ModalContext';

interface ServiceTier {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  mostPopular?: boolean;
  callToAction: string;
}

interface ServicePricingGridProps {
  title?: string;
  subtitle?: string;
  services: ServiceTier[];
}

const ServicePricingGrid: React.FC<ServicePricingGridProps> = ({
  title = "Choose Your Ascension Path",
  subtitle = "Select the perfect service tier for your business needs",
  services = [
    {
      name: "Elite AI Chatbot",
      description: "AI-powered responses that crush the competition",
      price: "$499",
      period: "per month",
      features: [
        "Neural network processing",
        "24/7 customer support",
        "Custom AI training",
        "Multi-language support",
        "Analytics dashboard"
      ],
      mostPopular: true,
      callToAction: "Begin Your Ascension"
    },
    {
      name: "Virtual Reception",
      description: "Professional call handling reserved for market leaders",
      price: "$299",
      period: "per month",
      features: [
        "Live agent support",
        "Call forwarding",
        "Message logging",
        "Appointment scheduling",
        "Email management"
      ],
      callToAction: "Secure Elite Access"
    },
    {
      name: "Quantum Web Presence",
      description: "Websites that dominate search results",
      price: "$999",
      period: "one-time",
      features: [
        "Custom design",
        "SEO optimization",
        "Mobile responsiveness",
        "Analytics integration",
        "Content management"
      ],
      callToAction: "Claim Your Dominance"
    }
  ]
}) => {
  const { openTrialModal } = useModal();

  const handleCTAClick = () => {
    openTrialModal();
  };

  return (
    <div className="max-w-7xl mx-auto">
      {(title || subtitle) && (
        <div className="text-center mb-12">
          {title && <h2 className="text-4xl font-bold mb-4 cosmic-gradient-text">{title}</h2>}
          {subtitle && <p className="text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index}
            className={`relative overflow-hidden rounded-xl transition-all duration-500 
              ${service.mostPopular 
                ? 'bg-gradient-to-b from-purple-900/30 to-background-dark/90 border-2 border-purple-500/50 transform hover:scale-105' 
                : 'bg-white/5 border border-purple-500/20 transform hover:scale-[1.02]'
              }`}
          >
            {service.mostPopular && (
              <div className="absolute top-0 right-0">
                <div className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg">
                  Most Popular
                </div>
              </div>
            )}
            
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold">{service.price}</span>
                <span className="text-gray-400 ml-2">{service.period}</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={handleCTAClick}
                className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center
                  ${service.mostPopular 
                    ? 'cosmic-btn cosmic-glow text-white' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
              >
                {service.callToAction}
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-white/5 rounded-xl p-8 border border-purple-500/20">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-3 cosmic-gradient-text">Why Every Business Choose Us</h3>
          <p className="text-gray-300">The exclusive advantages of our cutting-edge services</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/5 rounded-lg p-5 border border-purple-500/10">
            <Shield className="h-8 w-8 text-purple-400 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Maximum Security</h4>
            <p className="text-gray-400 text-sm">Quantum-grade encryption protects all your data</p>
          </div>
          
          <div className="bg-white/5 rounded-lg p-5 border border-purple-500/10">
            <Zap className="h-8 w-8 text-purple-400 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Lightning Fast</h4>
            <p className="text-gray-400 text-sm">3.2x faster processing than industry standards</p>
          </div>
          
          <div className="bg-white/5 rounded-lg p-5 border border-purple-500/10">
            <Clock className="h-8 w-8 text-purple-400 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Rapid Implementation</h4>
            <p className="text-gray-400 text-sm">4-hour setup vs competitors' 6+ weeks</p>
          </div>
          
          <div className="bg-white/5 rounded-lg p-5 border border-purple-500/10">
            <Brain className="h-8 w-8 text-purple-400 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Advanced AI</h4>
            <p className="text-gray-400 text-sm">Self-optimizing neural networks that evolve</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePricingGrid;