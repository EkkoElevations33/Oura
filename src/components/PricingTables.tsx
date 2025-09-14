import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, X, ChevronRight, Star, ArrowRight, Shuffle, Package, Bot, Headphones, Globe, Zap, Shield, Briefcase, Gift, Lock, Rocket as RocketIcon, Clock, CloudLightning as Lightning, Badge, Award, Users, Brain } from 'lucide-react';
import EnhancedHeadline from './EnhancedHeadline';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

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

// Service data with pricing information
const services = [
  {
    id: 'chatbot',
    name: 'Chatbot Services',
    tagline: 'Intelligent AI Support, 24/7',
    icon: Bot,
    tiers: [
      {
        name: 'Basic',
        monthlyPrice: 99.99,
        annualPrice: 74.99,
        features: [
          'Up to 5 users',
          'Basic predictive analytics',
          'Standard dashboards',
          'Email support',
          '5 industry algorithms',
          '1TB data processing'
        ],
        popular: false
      },
      {
        name: 'Professional',
        monthlyPrice: 149.99,
        annualPrice: 124.99,
        features: [
          'Everything in Basic',
          '24/7 availability',
          'Advanced lead qualification',
          'CRM integration',
          'Multi-language support',
          'Analytics dashboard',
          'API access',
          'Custom integrations'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthlyPrice: 174.99,
        annualPrice: 144.99,
        features: [
          'Everything in Professional',
          'Custom AI training',
          'Voice capabilities',
          'Advanced analytics',
          'Custom integrations',
          'Dedicated success manager',
          'White-label option',
          'Advanced security features',
          'On-premise deployment option'
        ],
        popular: false
      }
    ]
  },
  {
    id: 'receptionist',
    name: 'AI Receptionist',
    tagline: 'Virtual Staff That Never Sleeps',
    icon: Headphones,
    tiers: [
      {
        name: 'Basic',
        monthlyPrice: 149.99,
        annualPrice: 134.99,
        features: [
          'Business hours coverage',
          'Call answering',
          'Message taking',
          'Appointment scheduling',
          'Basic call routing'
        ],
        popular: false
      },
      {
        name: 'Professional',
        monthlyPrice: 249.99,
        annualPrice: 224.99,
        features: [
          'Everything in Basic',
          'Extended hours coverage',
          'Live chat support',
          'CRM updating',
          'Email handling',
          'Call screening'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        monthlyPrice: 374.99,
        annualPrice: 344.99,
        features: [
          'Everything in Professional',
          '24/7 coverage',
          'Dedicated agents',
          'Custom call scripts',
          'Advanced reporting',
          'Quality assurance',
          'Multilingual support'
        ],
        popular: false
      }
    ]
  },
  {
    id: 'website',
    name: 'Website Creation',
    tagline: 'Conversion-Optimized Web Presence',
    icon: Globe,
    oneTime: true,
    tiers: [
      {
        name: 'Basic',
        price: 199.99,
        features: [
          'Responsive design',
          'Up to 5 pages',
          'Contact form',
          'Basic SEO setup',
          'Google Analytics'
        ],
        popular: false
      },
      {
        name: 'Professional',
        price: 299.99,
        features: [
          'Everything in Basic',
          'Up to 10 pages',
          'Content management system',
          'Blog functionality',
          'Advanced SEO',
          'Social media integration'
        ],
        popular: true
      },
      {
        name: 'Enterprise',
        price: 374.99,
        features: [
          'Everything in Professional',
          'Unlimited pages',
          'E-commerce functionality',
          'Custom functionality',
          'User accounts',
          'Content migration',
          'Performance optimization'
        ],
        popular: false
      }
    ]
  }
];

// Popular bundle combinations with enhanced descriptions
const popularBundles = [
  {
    name: "Starter Bundle",
    services: ["chatbot.Basic", "website.Basic"],
    discount: 15,
    description: "Instantly elevate your digital presence with a professionally designed website and 24/7 customer support. This essential combo saves you $227 while eliminating missed opportunities and establishing round-the-clock client engagement. Perfect for new businesses looking to make a powerful first impression.",
    benefits: ["24/7 Customer Support", "Professionally Designed Website", "Increased Lead Capture", "$227 in Savings"]
  },
  {
    name: "Growth Package",
    services: ["chatbot.Professional", "receptionist.Basic", "website.Basic"],
    discount: 20,
    description: "Turbocharge your customer experience with our most balanced solution. Professional AI support, human-like call handling, and a conversion-optimized website work seamlessly together, saving you $384 while delivering unmatched service quality. Ideal for growing businesses ready to accelerate their expansion.",
    benefits: ["Professional AI Support", "Human-Like Call Handling", "Conversion-Optimized Website", "$384 in Savings"]
  },
  {
    name: "Enterprise Solution",
    services: ["chatbot.Enterprise", "receptionist.Professional", "website.Professional"],
    discount: 25,
    description: "The ultimate market domination package used by industry leaders. Get white-glove implementation of our most advanced AI tools, premium reception services, and a cutting-edge website tailored to your exact specifications. Save over $925 while deploying the same technology stack powering Fortune 500 companies.",
    benefits: ["Advanced AI Implementation", "Premium Reception Services", "Fortune 500 Technology Stack", "$925+ in Savings"]
  }
];

// Price formatter
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(price);
};

// Tab Component
const TabNavigation: React.FC<{
  tabs: { id: string; name: string; icon: React.ElementType }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="mb-10 hidden md:block">
      <div className="inline-flex bg-white/5 rounded-lg p-1 border border-purple-500/20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`px-6 py-3 rounded-lg flex items-center transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-white/5'
              }`}
              onClick={() => onTabChange(tab.id)}
            >
              <Icon className="w-5 h-5 mr-2" />
              {tab.name}
            </button>
          );
        })}
        <button
          className={`px-6 py-3 rounded-lg flex items-center transition-all duration-300 ${
            activeTab === 'one-time-purchase'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/5'
          }`}
          onClick={() => onTabChange('one-time-purchase')}
        >
          <Package className="w-5 h-5 mr-2" />
          One-Time System Purchase
        </button>
        
        <button
          className={`px-6 py-3 rounded-lg flex items-center transition-all duration-300 ${
            activeTab === 'bundle'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/5'
          }`}
          onClick={() => onTabChange('bundle')}
        >
          <Package className="w-5 h-5 mr-2" />
          Custom Bundle
        </button>
      </div>
    </div>
  );
};

// Mobile Service Grid - 2x2 grid for mobile
const MobileServiceGrid: React.FC<{
  services: { id: string; name: string; icon: React.ElementType }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}> = ({ services, activeTab, onTabChange }) => {
  return (
    <div className="md:hidden mb-8">
      <div className="grid grid-cols-2 gap-3 mx-auto">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              className={`min-w-[140px] h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                activeTab === service.id
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-white/5 border border-purple-500/20 text-gray-300 hover:bg-white/10'
              }`}
              onClick={() => onTabChange(service.id)}
            >
              <Icon className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">{service.name}</span>
            </button>
          );
        })}
        <button
          className={`min-w-[140px] h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
            activeTab === 'one-time-purchase'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-white/5 border border-purple-500/20 text-gray-300 hover:bg-white/10'
          }`}
          onClick={() => onTabChange('one-time-purchase')}
        >
          <Package className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">One-Time Purchase</span>
        </button>
        
        <button
          className={`min-w-[140px] h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
            activeTab === 'bundle'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-white/5 border border-purple-500/20 text-gray-300 hover:bg-white/10'
          }`}
          onClick={() => onTabChange('bundle')}
        >
          <Package className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Custom Bundle</span>
        </button>
      </div>
    </div>
  );
};

// Pricing Toggle Component
const PricingToggle: React.FC<{
  isAnnual: boolean;
  onToggle: () => void;
}> = ({ isAnnual, onToggle }) => {
  return (
    <div className="flex justify-center mb-10">
      <div className="pricing-toggle inline-flex items-center">
        <span className={`toggle-option ${!isAnnual ? 'active' : ''}`}>Monthly</span>
        <label className="switch mx-3">
          <input type="checkbox" checked={isAnnual} onChange={onToggle} />
          <span className="slider"></span>
        </label>
        <span className={`toggle-option ${isAnnual ? 'active' : ''}`}>
          Annual
          <span className="savings-badge ml-2">Save 20%</span>
        </span>
      </div>
    </div>
  );
};

// Price Card Component
const PriceCard: React.FC<{
  tier: any;
  serviceId: string;
  isAnnual: boolean;
  onSelect: (serviceId: string, tierName: string) => void;
  selected?: boolean;
  onPurchaseClick: (serviceData: any) => void;
}> = ({ tier, serviceId, isAnnual, onSelect, selected, onPurchaseClick }) => {
  // Number scramble animation for prices
  const [displayPrice, setDisplayPrice] = useState<string>(
    serviceId === 'website' || serviceId === 'one-time-purchase'
      ? formatPrice(tier.price || 0)
      : formatPrice(isAnnual ? (tier.annualPrice || 0) : (tier.monthlyPrice || 0))
  );
  
  const prevPrice = useRef<number>(
    serviceId === 'website' || serviceId === 'one-time-purchase'
      ? (tier.price || 0)
      : (isAnnual ? (tier.annualPrice || 0) : (tier.monthlyPrice || 0))
  );
  
  useEffect(() => {
    const targetPrice = serviceId === 'website' || serviceId === 'one-time-purchase'
      ? (tier.price || 0)
      : (isAnnual ? (tier.annualPrice || 0) : (tier.monthlyPrice || 0));
    
    if (prevPrice.current === targetPrice) return;
    
    let startTimestamp: number;
    const duration = 800; // Animation duration in ms
    const animatePrice = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = (timestamp - startTimestamp) / duration;
      
      if (progress < 1) {
        const currentPrice = prevPrice.current + (targetPrice - prevPrice.current) * progress;
        setDisplayPrice(formatPrice(Math.round(currentPrice)));
        requestAnimationFrame(animatePrice);
      } else {
        setDisplayPrice(formatPrice(targetPrice));
        prevPrice.current = targetPrice;
      }
    };
    
    requestAnimationFrame(animatePrice);
  }, [isAnnual, tier, serviceId]);

  const handlePurchaseClick = () => {
    // Find the service details
    const service = services.find(s => s.id === serviceId);
    
    // Prepare service data to pass to checkout
    const serviceData = {
      service_type: service?.name || '',
      price: serviceId === 'website' || serviceId === 'one-time-purchase'
        ? formatPrice(tier.price || 0)
        : formatPrice(isAnnual ? (tier.annualPrice || 0) : (tier.monthlyPrice || 0)),
      selected_plan: tier.name
    };
    
    // Call the parent component's purchase function
    onPurchaseClick(serviceData);
  };
  
  return (
    <div className={`pricing-card relative ${tier.popular ? 'popular-package' : ''} ${selected ? 'border-2 border-purple-500' : ''}`}>
      {tier.popular && (
        <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full transform rotate-3 z-10 shadow-lg">
          Most Popular
        </div>
      )}
      
      <div className="p-6 relative">
        <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
        
        <div className="price-container mb-6">
          <div className="text-4xl font-bold price-animation">
            {displayPrice}
          </div>
          <div className="text-sm text-gray-400">
            {serviceId === 'website' || serviceId === 'one-time-purchase' ? 'one-time payment' : (isAnnual ? 'per year' : 'per month')}
          </div>
        </div>
        
        <ul className="space-y-3 mb-8">
          {tier.features.map((feature: string, index: number) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="space-y-2">
          <button 
            onClick={handlePurchaseClick}
            className="w-full py-3 rounded-lg font-medium transition-all duration-300 hover:translate-y-[-2px] flex items-center justify-center"
            style={{
              background: tier.popular 
                ? 'linear-gradient(135deg, #785BFA, #6349D5)' 
                : 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
              boxShadow: tier.popular 
                ? '0 4px 12px rgba(107, 76, 230, 0.3)' 
                : '0 2px 6px rgba(0, 0, 0, 0.1)'
            }}
          >
            <span>{tier.popular ? 'Deploy Optimal Solution' : 'Purchase Now'}</span>
            <ChevronRight className="inline-block ml-2 h-4 w-4" />
          </button>
          
          <button 
            onClick={() => onSelect(serviceId, tier.name === selected ? "" : tier.name)}
            className={`w-full py-2 rounded-lg font-medium transition-all border ${
              selected && tier.name === selected
                ? 'bg-purple-600 text-white border-purple-600' 
                : 'bg-transparent text-gray-300 border-gray-600 hover:border-purple-400'
            }`}
          >
            {selected && tier.name === selected ? 'Selected for Bundle' : 'Add to Bundle'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Number animation component
const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValue = useRef(0);
  
  useEffect(() => {
    let startTimestamp: number;
    const duration = 1000; // Animation duration in ms
    
    const animateValue = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = (timestamp - startTimestamp) / duration;
      
      if (progress < 1) {
        const currentValue = prevValue.current + (value - prevValue.current) * progress;
        setDisplayValue(Math.round(currentValue));
        requestAnimationFrame(animateValue);
      } else {
        setDisplayValue(value);
        prevValue.current = value;
      }
    };
    
    requestAnimationFrame(animateValue);
  }, [value]);
  
  return <span>{displayValue}</span>;
};

// Bundle Builder Component
const BundleBuilder: React.FC<{
  services: any[];
  isAnnual: boolean;
  selectedBundle: Record<string, string>;
  onBundleChange: (serviceId: string, tierName: string) => void;
  onPurchaseClick: (serviceData: any) => void;
}> = ({ services, isAnnual, selectedBundle, onBundleChange, onPurchaseClick }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [bundleDiscount, setBundleDiscount] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [selectedPopularBundle, setSelectedPopularBundle] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Calculate total price whenever selection changes
  useEffect(() => {
    let total = 0;
    let itemCount = 0;
    
    // Calculate base price
    Object.entries(selectedBundle).forEach(([serviceId, tierName]) => {
      if (!tierName) return;
      
      const service = services.find(s => s.id === serviceId);
      if (!service) return;
      
      const tier = service.tiers.find((t: any) => t.name === tierName);
      if (!tier) return;
      
      if (service.id === 'website') {
        total += tier.price;
      } else {
        const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;
        total += price;
      }
      itemCount++;
    });
    
    // Calculate discount
    let discount = 0;
    if (itemCount >= 3) {
      discount = 0.25; // 25% discount for 3+ items
    } else if (itemCount === 2) {
      discount = 0.15; // 15% discount for 2 items
    }
    
    // Check if matches a popular bundle
    const bundleString = Object.entries(selectedBundle)
      .filter(([_, tierName]) => tierName)
      .map(([serviceId, tierName]) => `${serviceId}.${tierName}`)
      .sort()
      .join(',');
    
    const matchedBundle = popularBundles.find(bundle => {
      const bundleServices = [...bundle.services].sort().join(',');
      return bundleString === bundleServices;
    });
    
    if (matchedBundle) {
      discount = matchedBundle.discount / 100;
      setSelectedPopularBundle(matchedBundle.name);
    } else {
      setSelectedPopularBundle(null);
    }
    
    setBundleDiscount(Math.round(total * discount));
    setTotalPrice(total);
    setFinalPrice(total - (total * discount));
  }, [selectedBundle, isAnnual, services]);
  
  // Enhanced bundle generation with animations and sound
  const handleGenerateBundle = () => {
    setIsLoading(true);
    
    // If there are selected services, prepare the bundle data
    if (Object.entries(selectedBundle).some(([_, tierName]) => tierName)) {
      // Prepare service data to pass to checkout
      const serviceData = {
        service_type: 'Custom Bundle',
        price: formatPrice(finalPrice),
        selected_plan: selectedPopularBundle || 'Custom Bundle'
      };
      
      // Allow animations to play before navigating
      setTimeout(() => {
        // Pass to the parent's purchase function
        onPurchaseClick(serviceData);
      }, 1000);
    } else {
      setIsLoading(false);
    }
  };
  
  // Apply popular bundle
  const applyPopularBundle = (bundle: any) => {
    // Convert bundle services to the required format
    const newSelectedBundle: Record<string, string> = {};
    services.forEach(service => {
      newSelectedBundle[service.id] = "";
    });
    
    bundle.services.forEach((serviceString: string) => {
      const [serviceId, tierName] = serviceString.split('.');
      newSelectedBundle[serviceId] = tierName;
    });
    
    // Update all services at once
    Object.entries(newSelectedBundle).forEach(([serviceId, tierName]) => {
      onBundleChange(serviceId, tierName);
    });
    
    setSelectedPopularBundle(bundle.name);
  };
  
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20 relative overflow-auto">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <Lightning className="w-6 h-6 mr-2 text-purple-400" />
          Strategic Solution Builder
        </h3>
        
        {/* SWAP: First show the Customize Your Solution section */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Shuffle className="w-5 h-5 mr-2 text-purple-400" />
            <h4 className="text-lg font-semibold">Customize Your Solution</h4>
          </div>
          
          {services.map((service) => (
            <div key={service.id} className="mb-6 transform transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center mb-3">
                <service.icon className="w-5 h-5 mr-2 text-purple-400" />
                <div>
                  <h5 className="font-medium">{service.name}</h5>
                  <p className="text-xs text-gray-400">{service.tagline}</p>
                </div>
              </div>
              
              <div className="ml-7 grid grid-cols-1 md:grid-cols-3 gap-3">
                {service.tiers.map((tier: any) => (
                  <div 
                    key={tier.name}
                    className={`
                      p-3 rounded-lg cursor-pointer transition-all duration-300 text-sm
                      ${selectedBundle[service.id] === tier.name 
                        ? 'bg-purple-500/30 border-2 border-purple-500 shadow-lg shadow-purple-500/20' 
                        : 'bg-white/5 border border-white/10 hover:border-purple-400/30 hover:bg-white/8'}
                    `}
                    onClick={() => onBundleChange(service.id, tier.name === selectedBundle[service.id] ? "" : tier.name)}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">{tier.name}</span>
                      {selectedBundle[service.id] === tier.name ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        tier.popular && <Star className="w-3 h-3 text-yellow-400" />
                      )}
                    </div>
                    <div className="text-sm text-purple-300">
                      {service.id === 'website' ? formatPrice(tier.price) : formatPrice(isAnnual ? tier.annualPrice : tier.monthlyPrice)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* SWAP: Then show the Recommended Combinations */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Badge className="w-5 h-5 mr-2 text-amber-400" />
            <h4 className="text-lg font-semibold text-amber-300">Recommended Combinations</h4>
          </div>
          
          <div className="grid grid-cols-1 gap-4 mb-8">
            {popularBundles.map((bundle) => (
              <div 
                key={bundle.name}
                className={`
                  p-4 rounded-lg border transition-all duration-300 cursor-pointer
                  ${selectedPopularBundle === bundle.name 
                    ? 'bg-purple-500/20 border-purple-500' 
                    : 'bg-white/5 border-white/10 hover:border-purple-400/30'}
                `}
                onClick={() => applyPopularBundle(bundle)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-semibold flex items-center">
                      {bundle.name}
                      {selectedPopularBundle === bundle.name && (
                        <CheckCircle className="w-4 h-4 text-green-400 ml-2" />
                      )}
                    </h5>
                    <p className="text-sm text-gray-400 mt-2">{bundle.description}</p>
                    
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {bundle.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-400 mr-1 flex-shrink-0" />
                          <span className="text-xs text-gray-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm bg-green-500/20 text-green-400 font-medium px-3 py-1 rounded-full flex-shrink-0">
                    {bundle.discount}% off
                  </div>
                </div>
                
                <div className="mt-3 flex flex-wrap gap-2">
                  {bundle.services.map((service: string) => {
                    const [serviceId, tierName] = service.split('.');
                    const serviceInfo = services.find(s => s.id === serviceId);
                    return (
                      <span 
                        key={service} 
                        className="inline-flex items-center px-2 py-1 rounded-md bg-white/10 text-xs"
                      >
                        {serviceInfo?.name} - {tierName}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div>
        <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20 mb-6 relative">
          <div className="absolute top-0 right-0 rounded-tr-xl rounded-bl-xl bg-purple-500/30 text-white text-xs font-bold px-3 py-1.5">
            Your Bundle Preview
          </div>
          
          <h3 className="text-2xl font-bold mb-6">Your Strategic Package</h3>
          
          <div className="mb-6">
            {Object.entries(selectedBundle).some(([_, tierName]) => tierName) ? (
              <div className="space-y-4">
                {Object.entries(selectedBundle).map(([serviceId, tierName]) => {
                  if (!tierName) return null;
                  
                  const service = services.find(s => s.id === serviceId);
                  const tier = service?.tiers.find((t: any) => t.name === tierName);
                  if (!service || !tier) return null;
                  
                  return (
                    <div key={serviceId} className="flex justify-between items-center py-2 border-b border-white/10">
                      <div>
                        <div className="flex items-center">
                          <service.icon className="w-4 h-4 mr-2 text-purple-400" />
                          <span className="font-medium">{service.name}</span>
                        </div>
                        <div className="text-xs text-gray-400 ml-6">{tier.name} Plan</div>
                      </div>
                      <div className="flex items-center">
                        <span>
                          {service.id === 'website' 
                            ? formatPrice(tier.price) 
                            : formatPrice(isAnnual ? tier.annualPrice : tier.monthlyPrice)
                          }
                        </span>
                        <button 
                          onClick={() => onBundleChange(serviceId, "")}
                          className="ml-2 p-1 text-gray-400 hover:text-white transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center text-gray-400 border border-dashed border-purple-500/20 rounded-lg">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select services to create your custom package</p>
                <p className="text-sm text-gray-500 mt-2">Combine multiple services for maximum savings</p>
              </div>
            )}
          </div>
          
          {Object.entries(selectedBundle).some(([_, tierName]) => tierName) && (
            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              
              <div className="flex justify-between text-green-400">
                <span>Bundle Savings:</span>
                <span>-{formatPrice(bundleDiscount)}</span>
              </div>
              
              <div className="flex justify-between font-bold text-lg">
                <span>Your {isAnnual ? 'Annual' : 'Monthly'} Investment:</span>
                <span className="text-purple-300">{formatPrice(finalPrice)}</span>
              </div>
              
              {selectedPopularBundle && (
                <div className="bg-purple-500/20 p-4 rounded-lg text-sm flex items-start mt-4">
                  <Gift className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-purple-400" />
                  <div>
                    <div className="font-semibold text-white mb-1">{selectedPopularBundle} Selected!</div>
                    <p className="text-gray-300">
                      You're saving {formatPrice(bundleDiscount)} with our most popular combination!
                      {Object.entries(selectedBundle).some(([serviceId, tierName]) => 
                        serviceId === 'website' && tierName) && ' Plus get discounted website development!'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20 relative">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-purple-400" />
            Strategic Bundle Benefits
          </h3>
          
          <ul className="space-y-3 mb-6">
            <li className="flex items-start">
              <Lightning className="w-5 h-5 text-[#B829F7] mr-2 flex-shrink-0 mt-0.5 icon-pulse" />
              <span className="text-sm">Save up to <span className="text-green-400 font-bold">25%</span> with our integrated solutions</span>
            </li>
            <li className="flex items-start">
              <Shield className="w-5 h-5 text-[#B829F7] mr-2 flex-shrink-0 mt-0.5 icon-pulse" />
              <span className="text-sm">Unified security framework with quantum-grade protection</span>
            </li>
            <li className="flex items-start">
              <Briefcase className="w-5 h-5 text-[#B829F7] mr-2 flex-shrink-0 mt-0.5 icon-pulse" />
              <span className="text-sm">Streamlined billing through one consolidated dashboard</span>
            </li>
            <li className="flex items-start">
              <Users className="w-5 h-5 text-[#B829F7] mr-2 flex-shrink-0 mt-0.5 icon-pulse" />
              <span className="text-sm">VIP support with dedicated implementation specialist</span>
            </li>
            <li className="flex items-start">
              <Brain className="w-5 h-5 text-[#B829F7] mr-2 flex-shrink-0 mt-0.5 icon-pulse-strong" />
              <span className="text-sm">AI-optimized integration between all services</span>
            </li>
          </ul>
          
          <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 p-4 rounded-lg border border-purple-500/20 mb-6">
            <div className="flex items-center mb-2">
              <Clock className="w-4 h-4 text-[#B829F7] mr-2 icon-pulse-strong" />
              <span className="text-sm font-medium text-white">Limited Time Offer</span>
            </div>
            <p className="text-xs text-gray-300">
              Bundle services now and receive 3 months of premium support <span className="text-white font-medium">absolutely free</span>.
              <span className="block mt-2">Offer valid for the next <span className="text-yellow-400 font-medium"><CountdownTimer hours={72} minutes={0} /></span></span>
            </p>
          </div>
          
          <button
            onClick={handleGenerateBundle}
            disabled={!Object.entries(selectedBundle).some(([_, tierName]) => tierName)}
            className={`premium-bundle-btn w-full py-4 px-6 rounded-lg font-bold text-lg text-white flex items-center justify-center transition-all duration-300 ${!Object.entries(selectedBundle).some(([_, tierName]) => tierName) ? 'opacity-50 cursor-not-allowed' : 'transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20'}`}
            style={{
              background: 'linear-gradient(135deg, #785BFA, #6349D5)',
              boxShadow: '0 4px 15px rgba(107, 76, 230, 0.35), 0 8px 25px rgba(107, 76, 230, 0.2)'
            }}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Finalizing Your Bundle...
              </>
            ) : (
              <>
                Deploy Your Strategic Solution
                <RocketIcon className="ml-2 h-5 w-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Service Pricing Tables Component
const ServicePricingTables: React.FC<{
  service: any;
  isAnnual: boolean;
  selectedTier: string;
  onSelect: (serviceId: string, tierName: string) => void;
  onPurchaseClick: (serviceData: any) => void;
}> = ({ service, isAnnual, selectedTier, onSelect, onPurchaseClick }) => {
  // Special handling for one-time purchase tab
  if (service.id === 'one-time-purchase') {
    return (
      <div className="space-y-12">
        {/* Chatbot Services Section */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Chatbot Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.tiers.filter((tier: any) => tier.serviceType === 'chatbot').map((tier: any) => (
              <PriceCard 
                key={tier.name}
                tier={tier}
                serviceId={service.id}
                isAnnual={false}
                onSelect={onSelect}
                selected={selectedTier === tier.name}
                onPurchaseClick={onPurchaseClick}
              />
            ))}
          </div>
        </div>
        
        {/* AI Receptionist Services Section */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">AI Receptionist Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.tiers.filter((tier: any) => tier.serviceType === 'receptionist').map((tier: any) => (
              <PriceCard 
                key={tier.name}
                tier={tier}
                serviceId={service.id}
                isAnnual={false}
                onSelect={onSelect}
                selected={selectedTier === tier.name}
                onPurchaseClick={onPurchaseClick}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {service.tiers.map((tier: any) => (
          <PriceCard 
            key={tier.name}
            tier={tier}
            serviceId={service.id}
            isAnnual={isAnnual}
            onSelect={onSelect}
            selected={selectedTier === tier.name}
            onPurchaseClick={onPurchaseClick}
          />
        ))}
      </div>
    </div>
  );
};

// Main Pricing Tables Component
const PricingTables: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bundle');
  const [isAnnual, setIsAnnual] = useState(true);
  
  // Track selected tiers for each service
  const [selectedTiers, setSelectedTiers] = useState<Record<string, string>>({
    chatbot: '',
    receptionist: '',
    website: ''
  });
  
  // Handle tier selection
  const handleTierSelect = (serviceId: string, tierName: string) => {
    setSelectedTiers(prev => ({
      ...prev,
      [serviceId]: tierName === prev[serviceId] ? '' : tierName
    }));
    
    // Auto-switch to bundle tab when multiple services are selected
    const selectedCount = Object.values(selectedTiers).filter(Boolean).length;
    if (selectedCount >= 1 && tierName !== '' && serviceId !== activeTab.split('.')[0]) {
      setActiveTab('bundle');
    }
  };

  // Handle purchase click
  const handlePurchaseClick = (serviceData: any) => {
    // Navigate to checkout page with service data
    navigate('/checkout', { state: { serviceData } });
  };
  
  return (
    <div className="relative">
      <div className="relative z-10">
        {/* Desktop Navigation */}
        <TabNavigation 
          tabs={services.map(s => ({ id: s.id, name: s.name, icon: s.icon }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        {/* Mobile 2x2 Service Grid */}
        <MobileServiceGrid 
          services={services.map(s => ({ id: s.id, name: s.name, icon: s.icon }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <PricingToggle isAnnual={isAnnual} onToggle={() => setIsAnnual(!isAnnual)} />
        
        <div className="pricing-content relative z-10">
          {activeTab === 'bundle' ? (
            <div id="bundle-section">
              <BundleBuilder 
                services={services}
                isAnnual={isAnnual}
                selectedBundle={selectedTiers}
                onBundleChange={handleTierSelect}
                onPurchaseClick={handlePurchaseClick}
              />
            </div>
          ) : activeTab === 'one-time-purchase' ? (
            <ServicePricingTables 
              service={{
                id: 'one-time-purchase',
                name: 'One-Time System Purchase',
                tagline: 'Complete System Ownership',
                tiers: [
                  // Chatbot Services
                  {
                    name: 'Chatbot - Basic',
                    price: 174.99,
                    serviceType: 'chatbot',
                    features: [
                      'Complete chatbot system ownership',
                      'No monthly fees or subscriptions',
                      'Full source code included',
                      'Lifetime updates for 1 year',
                      'Self-hosting capabilities',
                      'Basic customization options'
                    ],
                    popular: false
                  },
                  {
                    name: 'Chatbot - Professional',
                    price: 274.99,
                    serviceType: 'chatbot',
                    features: [
                      'Everything in Basic',
                      'Advanced AI training modules',
                      'Multi-language support',
                      'API access and documentation',
                      'Priority support for 6 months',
                      'Custom branding options'
                    ],
                    popular: true
                  },
                  {
                    name: 'Chatbot - Enterprise',
                    price: 349.99,
                    serviceType: 'chatbot',
                    features: [
                      'Everything in Professional',
                      'White-label licensing',
                      'Advanced analytics dashboard',
                      'Custom AI model training',
                      'Dedicated implementation support',
                      'Lifetime priority support'
                    ],
                    popular: false
                  },
                  // AI Receptionist Services
                  {
                    name: 'Receptionist - Basic',
                   price: 299.99,
                    serviceType: 'receptionist',
                    features: [
                      'Complete receptionist system',
                      'Call handling and routing',
                      'Basic appointment scheduling',
                      'Email integration',
                      'Standard voice options',
                      '6 months of updates'
                    ],
                    popular: false
                  },
                  {
                    name: 'Receptionist - Professional',
                   price: 399.99,
                    serviceType: 'receptionist',
                    features: [
                      'Everything in Basic',
                      'Advanced call screening',
                      'CRM integration',
                      'Multi-line support',
                      'Custom voice training',
                      '12 months of updates'
                    ],
                    popular: true
                  },
                  {
                    name: 'Receptionist - Enterprise',
                   price: 549.99,
                    serviceType: 'receptionist',
                    features: [
                      'Everything in Professional',
                      'Unlimited call handling',
                      'Advanced reporting suite',
                      'Custom integration options',
                      'Dedicated training session',
                      'Lifetime updates included'
                    ],
                    popular: false
                  }
                ]
              }}
              isAnnual={false}
              selectedTier=""
              onSelect={handleTierSelect}
              onPurchaseClick={handlePurchaseClick}
            />
          ) : (
            <ServicePricingTables 
              service={services.find(s => s.id === activeTab)}
              isAnnual={isAnnual}
              selectedTier={selectedTiers[activeTab]}
              onSelect={handleTierSelect}
              onPurchaseClick={handlePurchaseClick}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// Add CountdownTimer component
const CountdownTimer: React.FC<{
  hours?: number;
  minutes?: number;
}> = ({ 
  hours = 48,
  minutes = 0
}) => {
  const [timeLeft, setTimeLeft] = useState(hours * 3600 + minutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Format the time
  const formatTime = () => {
    const h = Math.floor(timeLeft / 3600);
    const m = Math.floor((timeLeft % 3600) / 60);
    const s = timeLeft % 60;

    const hDisplay = h > 0 ? `${h}h ` : '';
    const mDisplay = m > 0 ? `${m}m ` : '';
    const sDisplay = s > 0 ? `${s}s` : '';

    return `${hDisplay}${mDisplay}${sDisplay}`.trim();
  };

  return (
    <span className="font-mono font-bold">
      {formatTime()}
    </span>
  );
};

export default PricingTables;