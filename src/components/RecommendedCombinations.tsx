import React, { useState } from 'react';
import { CheckCircle, Star, ArrowRight, Shield, Clock, Zap, Package, Award, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import SparkleEffect from './animations/SparkleEffect';
import MoneyParticles from './animations/MoneyParticles';

interface BundleCardProps {
  name: string;
  description: string;
  regularPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  savingsAmount: number;
  features: string[];
  benefits: string[];
  mostPopular?: boolean;
  bestValue?: boolean;
  limitedSpots?: boolean;
  onSelect: () => void;
  imageSrc?: string;
}

const BundleCard: React.FC<BundleCardProps> = ({
  name,
  description,
  regularPrice,
  discountedPrice,
  discountPercentage,
  savingsAmount,
  features,
  benefits,
  mostPopular = false,
  bestValue = false,
  limitedSpots = false,
  onSelect,
  imageSrc
}) => {
  const [showSparkles, setShowSparkles] = useState(false);
  const [showMoneyParticles, setShowMoneyParticles] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  const handleClick = () => {
    // Show money particles effect
    setShowMoneyParticles(true);
    setTimeout(() => setShowMoneyParticles(false), 1500);
    
    // Show sparkle effect after money particles
    setTimeout(() => {
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1000);
    }, 300);
    
    // Call the actual selection handler
    onSelect();
  };
  
  // Format prices with commas
  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    });
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl transition-all duration-500 h-full ${
        mostPopular 
          ? 'bg-gradient-to-b from-purple-900/40 to-background-dark/90 border-2 border-purple-500 transform hover:scale-[1.03] z-10 shadow-xl shadow-purple-500/20' 
          : bestValue
          ? 'bg-gradient-to-b from-indigo-900/40 to-background-dark/90 border-2 border-indigo-500/70 transform hover:scale-[1.02] shadow-lg shadow-indigo-500/10'
          : 'bg-white/5 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/40 transform hover:translate-y-[-5px]'
      }`}
    >
      {/* Sparkle and Money Particle effects */}
      <MoneyParticles containerRef={containerRef} active={showMoneyParticles} count={20} />
      <SparkleEffect containerRef={containerRef} active={showSparkles} count={15} />
      
      {/* Special tags */}
      {mostPopular && (
        <div className="absolute top-0 right-0">
          <div className="bg-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-lg shadow-lg transform rotate-[2deg] origin-top-right z-20">
            Most Popular
          </div>
        </div>
      )}
      
      {bestValue && (
        <div className="absolute top-0 left-0 right-0 text-center">
          <div className="inline-block bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-bold px-4 py-1 rounded-b-lg shadow-lg transform translate-y-[-2px] z-20">
            Best Value
          </div>
        </div>
      )}
      
      {limitedSpots && (
        <div className="absolute top-14 right-0">
          <div className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-l-lg shadow-lg z-20 flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            <span>Only 3 spots left</span>
          </div>
        </div>
      )}
      
      {/* Card Content */}
      <div className="p-6 flex flex-col h-full">
        {/* Card Header */}
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-2 text-white">{name}</h3>
          <p className="text-gray-300 text-sm h-12">{description}</p>
        </div>
        
        {/* Card Image (if provided) */}
        {imageSrc && (
          <div className="mb-5 rounded-lg overflow-hidden border border-purple-500/20">
            <img 
              src={imageSrc} 
              alt={name} 
              className="w-full h-36 object-cover transform transition-transform duration-700 hover:scale-105" 
            />
          </div>
        )}
        
        {/* Pricing Section */}
        <div className="mb-5 bg-white/5 rounded-lg p-4 border border-purple-500/20">
          {/* Regular and discounted prices */}
          <div className="flex justify-between items-start mb-1">
            <div className="flex items-center">
              <span className="text-3xl font-bold text-white">{formatPrice(discountedPrice)}</span>
              {regularPrice > discountedPrice && (
                <span className="text-gray-400 line-through ml-2 text-sm">{formatPrice(regularPrice)}</span>
              )}
            </div>
            {discountPercentage > 0 && (
              <span className="bg-green-500/20 text-green-400 text-xs font-medium px-2 py-1 rounded-full border border-green-500/30">
                Save {discountPercentage}%
              </span>
            )}
          </div>
          
          {/* Savings amount */}
          {savingsAmount > 0 && (
            <div className="text-sm text-green-400 mb-2">
              You save {formatPrice(savingsAmount)}
            </div>
          )}
          
          {/* Value props */}
          <div className="flex flex-wrap gap-2 mt-3">
            {benefits.slice(0, 2).map((benefit, index) => (
              <span key={index} className="bg-purple-500/20 text-xs text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 flex items-center">
                <CheckCircle className="w-3 h-3 mr-1 text-purple-300" />
                {benefit}
              </span>
            ))}
          </div>
        </div>
        
        {/* Features List */}
        <div className="space-y-3 mb-6 flex-grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mt-0.5 mr-2">
                <CheckCircle className="w-3 h-3 text-green-400" />
              </div>
              <span className="text-sm text-gray-200">{feature}</span>
            </div>
          ))}
        </div>
        
        {/* Select Button */}
        <button
          onClick={handleClick}
          className={`w-full py-4 rounded-lg font-semibold transition-all flex items-center justify-center group ${
            mostPopular 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40' 
              : bestValue
              ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:shadow-indigo-600/40'
              : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          Choose This Bundle
          <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
        </button>
        
        {/* Trust Indicators */}
        <div className="mt-4 pt-4 border-t border-purple-500/10 text-xs text-gray-400 flex justify-center">
          <div className="flex items-center">
            <Shield className="w-3 h-3 mr-1 text-gray-400" />
            <span>Money-back guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecommendedCombinations: React.FC = () => {
  const navigate = useNavigate();
  const { openTrialModal } = useModal();
  
  // Sample bundle data with compelling sales copy
  const bundles = [
    {
      id: 'essentials',
      name: "Digital Essentials",
      description: "Perfect digital foundation for small businesses ready to establish a professional online presence",
      regularPrice: 349.99,
      discountedPrice: 274.99,
      discountPercentage: 21,
      savingsAmount: 75,
      features: [
        "Professional responsive website with up to 5 pages",
        "24/7 AI chatbot for instant lead capture",
        "SEO optimization for local search visibility",
        "Mobile-friendly design that looks perfect on all devices",
        "Contact form with lead notifications",
        "Google Analytics integration"
      ],
      benefits: ["24/7 Lead Capture", "Professional Image", "No Technical Skills Needed"],
      mostPopular: false,
      bestValue: false,
      limitedSpots: false,
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 'growth',
      name: "Business Growth",
      description: "Comprehensive digital solution for businesses ready to accelerate their growth and convert more leads",
      regularPrice: 549.99,
      discountedPrice: 444.99,
      discountPercentage: 19,
      savingsAmount: 105,
      features: [
        "Everything in Digital Essentials, plus:",
        "Advanced AI Receptionist for 24/7 call handling",
        "Custom AI chatbot with lead qualification capabilities",
        "Premium website with up to 10 pages and custom design",
        "Content management system for easy updates",
        "Email marketing automation tools",
        "Social media integration and automation"
      ],
      benefits: ["3.2x More Conversions", "$384 Monthly Savings", "Complete Digital Presence"],
      mostPopular: true,
      bestValue: false,
      limitedSpots: true,
      imageSrc: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 'premium',
      name: "Market Domination",
      description: "Elite digital transformation suite for established businesses seeking industry leadership",
      regularPrice: 749.99,
      discountedPrice: 599.99,
      discountPercentage: 20,
      savingsAmount: 150,
      features: [
        "Everything in Business Growth, plus:",
        "Enterprise AI solution with custom integration",
        "Full-service virtual reception with human backup",
        "Custom website with unlimited pages and features",
        "Advanced analytics dashboard with competitive insights",
        "Dedicated account manager and priority support",
        "Multi-language support for global reach"
      ],
      benefits: ["Elite Market Position", "Enterprise-Grade AI", "Strategic Advantage"],
      mostPopular: false,
      bestValue: true,
      limitedSpots: true,
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    }
  ];
  
  const handleSelectBundle = (bundleId: string) => {
    // Here we would typically add the bundle to cart or navigate to checkout
    console.log(`Selected bundle: ${bundleId}`);
    
    // For now, open the trial modal
    openTrialModal();
    
    // In a real implementation, we might navigate to checkout with the selected bundle
    // navigate('/checkout', { state: { selectedBundle: bundleId } });
  };
  
  return (
    <section id="recommended-combinations" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-white/5 border border-purple-500/30">
            <Package className="w-4 h-4 mr-2 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">RECOMMENDED COMBINATIONS</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 cosmic-gradient-text">
            Strategic Solutions Designed for Results
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Select the perfect combination tailored to your business needs and growth objectives
          </p>
        </div>
        
        {/* Bundle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundles.map((bundle) => (
            <BundleCard
              key={bundle.id}
              name={bundle.name}
              description={bundle.description}
              regularPrice={bundle.regularPrice}
              discountedPrice={bundle.discountedPrice}
              discountPercentage={bundle.discountPercentage}
              savingsAmount={bundle.savingsAmount}
              features={bundle.features}
              benefits={bundle.benefits}
              mostPopular={bundle.mostPopular}
              bestValue={bundle.bestValue}
              limitedSpots={bundle.limitedSpots}
              onSelect={() => handleSelectBundle(bundle.id)}
              imageSrc={bundle.imageSrc}
            />
          ))}
        </div>
        
        {/* Trust Indicators Section */}
        <div className="mt-16 bg-gradient-to-br from-background-dark/95 to-purple-900/20 backdrop-blur-md rounded-xl border border-purple-500/20 p-8 text-center">
          <h3 className="text-xl font-bold mb-6 cosmic-gradient-text">Why Customers Choose Our Bundles</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <div className="mb-4 bg-purple-500/20 p-3 rounded-full">
                <Zap className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Rapid Implementation</h4>
              <p className="text-gray-300 text-sm">Get up and running in just 4 hours, not weeks</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="mb-4 bg-purple-500/20 p-3 rounded-full">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Industry-Leading ROI</h4>
              <p className="text-gray-300 text-sm">Average 385% return on investment within 30 days</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="mb-4 bg-purple-500/20 p-3 rounded-full">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2">24/7 Customer Service</h4>
              <p className="text-gray-300 text-sm">Never miss a lead with around-the-clock support</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="mb-4 bg-purple-500/20 p-3 rounded-full">
                <Shield className="h-6 w-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Risk-Free Guarantee</h4>
              <p className="text-gray-300 text-sm">30-day satisfaction guarantee on all packages</p>
            </div>
          </div>
          
          <div className="mt-12">
            <button 
              onClick={() => navigate('/consultation')}
              className="py-4 px-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg font-semibold text-white shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40 transition-all transform hover:scale-105"
            >
              Create Your Custom Bundle
              <ArrowRight className="inline-block ml-2 h-5 w-5" />
            </button>
            
            <p className="mt-4 text-sm text-gray-400">
              Not sure which combination is right for you? Schedule a free consultation and we'll help you choose.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecommendedCombinations;