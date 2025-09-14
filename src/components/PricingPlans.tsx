import React, { useState, useEffect } from 'react';
import { CheckCircle, X, ArrowRight, Shield, Zap, Clock } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import CustomDropdown from './CustomDropdown';
import EnhancedHeadline from './EnhancedHeadline';

// Pricing tier interface
interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  mostPopular?: boolean;
  highlighted?: boolean;
}

const PricingPlans: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>('professional');
  const { openTrialModal } = useModal();

  // Define pricing tiers
  const pricingTiers: PricingTier[] = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Perfect for small businesses just beginning their AI journey',
      monthlyPrice: 199.99,
      annualPrice: 149.99,
      features: [
        'Up to 5 users',
        'Basic predictive analytics',
        'Standard dashboards',
        'Email support',
        'Knowledge base access',
        '1TB data processing'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Ideal for growing companies with advanced analytics needs',
      monthlyPrice: 399.99,
      annualPrice: 349.99,
      features: [
        'Up to 20 users',
        'Advanced predictive analytics',
        'Custom dashboards',
        'Priority support',
        'Integration with 15+ tools',
        'Neural network capabilities',
        'API access',
        'Custom training sessions'
      ],
      mostPopular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For organizations requiring maximum performance and security',
      monthlyPrice: 899.99,
      annualPrice: 799.99,
      features: [
        'Unlimited users',
        'Quantum neural networks',
        'Fully customizable platform',
        '24/7 dedicated support',
        'Advanced security features',
        'On-premise deployment option',
        'Custom AI model training',
        'White label options',
        'Executive strategy sessions'
      ]
    }
  ];

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Get price based on billing cycle
  const getPrice = (tier: PricingTier): string => {
    return formatCurrency(isAnnual ? tier.annualPrice : tier.monthlyPrice);
  };

  // Get tier by ID
  const getTierById = (tierId: string): PricingTier | undefined => {
    return pricingTiers.find(tier => tier.id === tierId);
  };

  // Generate pricing plan options for dropdown
  const generatePlanOptions = () => {
    return pricingTiers.map(tier => ({
      value: tier.id,
      label: `${tier.name} Plan: ${getPrice(tier)}/${isAnnual ? 'month (billed annually)' : 'month'}`
    }));
  };

  // Get current tier
  const currentTier = getTierById(selectedPlan) || pricingTiers[0];

  // Handle plan selection
  const handlePlanChange = (value: string) => {
    setSelectedPlan(value);
  };

  return (
    <section className="py-20 px-4 relative" id="pricing-plans">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <EnhancedHeadline 
            tag="h2" 
            effect="glitch" 
            className="text-4xl font-bold mb-4"
          >
            Choose Your Ascension Path
          </EnhancedHeadline>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Select the perfect solution tier for your specific business needs and objectives
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full p-1 border border-purple-500/20">
            <button 
              className={`px-6 py-2 rounded-full transition-all ${!isAnnual ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button 
              className={`px-6 py-2 rounded-full transition-all ${isAnnual ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
              onClick={() => setIsAnnual(true)}
            >
              Annual <span className="text-xs ml-1 bg-green-500/20 px-2 py-0.5 rounded-full text-green-400">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Three-Column Pricing Layout for Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-16">
          {pricingTiers.map((tier) => (
            <div 
              key={tier.id}
              className={`relative rounded-xl overflow-hidden transition-all duration-500 ${
                tier.mostPopular 
                  ? 'bg-gradient-to-b from-purple-900/40 to-background-dark/90 border-2 border-purple-500/50 shadow-lg shadow-purple-500/20 transform scale-105 z-10' 
                  : 'bg-white/5 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 hover:translate-y-[-5px]'
              }`}
            >
              {tier.mostPopular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg transform rotate-[2deg] origin-top-right">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-white">{tier.name}</h3>
                <p className="text-gray-300 h-12 mb-6">{tier.description}</p>

                <div className="mb-6 flex items-end">
                  <div className="text-4xl font-bold text-white">{getPrice(tier)}</div>
                  <div className="text-gray-400 ml-2">/{isAnnual ? 'mo' : 'month'}</div>
                </div>

                {isAnnual && (
                  <div className="mb-6 p-2 bg-green-500/10 rounded-lg text-center border border-green-500/20">
                    <p className="text-sm text-green-400">
                      Save {formatCurrency((tier.monthlyPrice - tier.annualPrice) * 12)} per year
                    </p>
                  </div>
                )}

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={openTrialModal}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center transition-all ${
                    tier.mostPopular 
                      ? 'cosmic-btn cosmic-glow text-white' 
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {tier.mostPopular ? "Start Premium Trial" : "Begin Your Ascension"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Pricing Display with Dropdown */}
        <div className="md:hidden bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 mb-16">
          {/* Plan Selection Dropdown */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Select Your Plan
            </label>
            <CustomDropdown
              options={generatePlanOptions()}
              value={selectedPlan}
              onChange={handlePlanChange}
              className="z-50"
            />
          </div>

          {/* Current Selected Plan Details */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2 text-white">{currentTier.name} Plan</h3>
            <p className="text-gray-300 mb-6">{currentTier.description}</p>

            <div className="flex items-baseline mb-6">
              <div className="text-4xl font-bold text-white">{getPrice(currentTier)}</div>
              <div className="text-gray-400 ml-2">/{isAnnual ? 'mo' : 'month'}</div>
            </div>

            {isAnnual && (
              <div className="mb-6 p-3 bg-green-500/10 rounded-lg text-center border border-green-500/20">
                <p className="text-sm text-green-400">
                  Save {formatCurrency((currentTier.monthlyPrice - currentTier.annualPrice) * 12)} per year
                </p>
              </div>
            )}
          </div>

          {/* Features List */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold mb-4 text-white">Included Features:</h4>
            <ul className="space-y-3">
              {currentTier.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button */}
          <button 
            onClick={openTrialModal}
            className="w-full cosmic-btn cosmic-glow py-4 text-white font-medium"
          >
            {currentTier.mostPopular ? "Start Premium Trial" : "Begin Your Ascension"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">100% Secure Platform</h3>
            <p className="text-sm text-gray-300">Enterprise-grade security with quantum-resistant encryption protocols</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">4-Hour Implementation</h3>
            <p className="text-sm text-gray-300">Rapid deployment while competitors take weeks - immediate competitive advantage</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">14-Day Trial Period</h3>
            <p className="text-sm text-gray-300">Risk-free trial with full access to all features and dedicated support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;