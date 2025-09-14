import React, { useState } from 'react';
import { CheckCircle, ArrowRight, Star } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const PricingTable: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const { openTrialModal, openDemoModal } = useModal();
  
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small businesses just beginning their AI journey",
      monthlyPrice: 499,
      annualPrice: 399,
      features: [
        "Up to 5 users",
        "Basic predictive analytics",
        "Standard dashboards",
        "Email support",
        "5 industry algorithms",
        "1TB data processing"
      ],
      cta: "Start Free Trial",
      ctaAction: openTrialModal,
      popular: false
    },
    {
      name: "Professional",
      description: "Ideal for growing companies with advanced analytics needs",
      monthlyPrice: 999,
      annualPrice: 799,
      features: [
        "Up to 20 users",
        "Advanced predictive analytics",
        "Custom dashboards",
        "Priority support",
        "10 industry algorithms",
        "5TB data processing",
        "API access",
        "Custom integrations"
      ],
      cta: "Start Free Trial",
      ctaAction: openTrialModal,
      popular: true
    },
    {
      name: "Enterprise",
      description: "For organizations requiring maximum performance and security",
      monthlyPrice: 2499,
      annualPrice: 1999,
      features: [
        "Unlimited users",
        "Quantum neural networks",
        "Fully customizable platform",
        "24/7 dedicated support",
        "All industry algorithms",
        "Unlimited data processing",
        "Advanced security features",
        "On-premise deployment option",
        "Custom AI model training"
      ],
      cta: "Contact Sales",
      ctaAction: openDemoModal,
      popular: false
    }
  ];

  return (
    <div className="pricing-section">
      <div className="flex justify-center mb-8">
        <div className="pricing-toggle">
          <span className={`toggle-option ${!isAnnual ? 'active' : ''}`}>Monthly</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={isAnnual} 
              onChange={() => setIsAnnual(!isAnnual)}
            />
            <span className="slider"></span>
          </label>
          <span className={`toggle-option ${isAnnual ? 'active' : ''}`}>
            Annual
            <span className="savings-badge">Save 20%</span>
          </span>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`pricing-card ${plan.popular ? 'popular-plan' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">
                <Star className="w-4 h-4 mr-1" />
                Most Popular
              </div>
            )}
            
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
            
            <div className="price-container mb-6">
              <span className="currency">$</span>
              <span className="price">{isAnnual ? plan.annualPrice : plan.monthlyPrice}</span>
              <span className="period">/ month</span>
            </div>
            
            {isAnnual && (
              <div className="annual-savings mb-6">
                <span className="text-sm text-purple-300">
                  ${(plan.monthlyPrice - plan.annualPrice) * 12} saved annually
                </span>
              </div>
            )}
            
            <ul className="feature-list mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start mb-3">
                  <CheckCircle className="w-5 h-5 text-purple-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button 
              onClick={plan.ctaAction}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                plan.popular 
                  ? 'cosmic-btn cosmic-btn-pulse text-white' 
                  : 'cosmic-btn-secondary text-white'
              }`}
            >
              {plan.cta}
              <ArrowRight className="inline-block ml-2 h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <p className="text-gray-300 mb-2">All plans include:</p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-400">
          <span className="flex items-center">
            <CheckCircle className="w-4 h-4 text-purple-400 mr-1" />
            14-day free trial
          </span>
          <span className="flex items-center">
            <CheckCircle className="w-4 h-4 text-purple-400 mr-1" />
            No credit card required
          </span>
          <span className="flex items-center">
            <CheckCircle className="w-4 h-4 text-purple-400 mr-1" />
            Cancel anytime
          </span>
          <span className="flex items-center">
            <CheckCircle className="w-4 h-4 text-purple-400 mr-1" />
            Free onboarding
          </span>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;