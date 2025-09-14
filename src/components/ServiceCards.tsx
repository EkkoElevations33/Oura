import React from 'react';
import { Package, Bot, Headphones, Globe, Rocket, Star, CheckCircle, ChevronRight, Zap, Shield, Award } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ServiceCards: React.FC = () => {
  const { openTrialModal } = useModal();
  
  // Service card data with enhanced copy
  const services = [
    {
      id: 'chatbot',
      title: 'Neural Engagement System',
      description: 'Revolutionary AI communication framework with real-time learning capabilities and predictive response intelligence',
      icon: Bot,
      color: 'from-indigo-500/30 to-purple-600/30',
      features: [
        'Self-evolving cognitive processing that improves with every interaction',
        '217% verifiable customer engagement improvement over traditional systems',
        'Enterprise-exclusive neural network deployment with priority access'
      ],
      benefits: 'Eliminates response delays and captures 3.4x more qualified leads'
    },
    {
      id: 'receptionist',
      title: 'Executive Virtual Reception',
      description: 'Premium multi-channel communication infrastructure that transforms client interactions into strategic advantages',
      icon: Headphones,
      color: 'from-blue-500/30 to-teal-500/30',
      features: [
        'Multi-channel integration protocol that unifies all client touchpoints',
        'Strategic priority client classification for VIP experiences',
        'Advanced information architecture that transforms data into insights'
      ],
      benefits: 'Reduces missed opportunities by 78% while enhancing professional image'
    },
    {
      id: 'website',
      title: 'Quantum Digital Presence',
      description: 'Conversion-engineered web architecture powered by proprietary algorithms that outperform competitors by 10x',
      icon: Globe,
      color: 'from-purple-500/30 to-fuchsia-500/30',
      features: [
        'Neural conversion framework that adapts to visitor behavior in real-time',
        'Competitive differentiation system that positions you as the market authority',
        'Limited implementation slots to maintain your exclusive market advantage'
      ],
      benefits: 'Increases conversion rates by 42% with AI-optimized visitor journeys'
    }
  ];

  const scrollToServices = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-12">
      {/* Custom Bundle Button - Enhanced with visual appeal */}
      <div className="mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-purple-500/20 animate-pulse rounded-xl opacity-50"></div>
        <button 
          className="w-full py-5 px-8 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center shadow-lg shadow-purple-900/20 relative overflow-hidden group"
          onClick={() => scrollToServices()}
        >
          {/* Animated shine effect */}
          <div className="absolute inset-0 w-1/4 bg-white/20 skew-x-30 -translate-x-full group-hover:translate-x-[400%] transition-all duration-1000 ease-in-out"></div>
          
          <Package className="mr-3 h-6 w-6" />
          <span className="mr-2">Secure Your Strategic Competitive Advantage</span>
          <div className="ml-1 px-2 py-0.5 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/30">
            {/* Sparkle icon */}
            <Star className="w-3 h-3 inline mr-1" fill="currentColor" />
            <span>ELITE ACCESS</span>
          </div>
        </button>
      </div>
      
      {/* Service Cards Container - Enhanced with visual effects */}
      <div className="flex flex-col md:flex-row gap-6">
        {services.map((service, index) => (
          <div 
            key={service.id}
            className="flex-1 bg-gradient-to-b from-background-dark/90 to-background-dark/70 backdrop-blur-md rounded-xl border border-purple-500/20 overflow-hidden transition-all duration-500 hover:border-purple-500/40 hover:transform hover:translate-y-[-5px] hover:shadow-xl hover:shadow-purple-900/10 relative group"
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br opacity-20 transition-opacity duration-300 group-hover:opacity-40" style={{ backgroundImage: `linear-gradient(to bottom right, ${service.color.split('from-')[1].split('/')[0]}/10, ${service.color.split('to-')[1].split('/')[0]}/20)` }}></div>
            
            {/* Top glowing border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-70 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Card Header with Gradient */}
            <div className={`h-1 w-full bg-gradient-to-r ${service.color}`}></div>
            
            {/* Card Content */}
            <div className="p-6 relative z-10">
              {/* Icon - Enhanced with glow effect */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-purple-900/30 to-background-dark/60 flex items-center justify-center relative">
                <service.icon className="h-8 w-8 text-purple-400 relative z-10" />
                <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-md opacity-70 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              {/* Title - Enhanced with gradient text */}
              <h3 className="text-xl font-bold text-center mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100">{service.title}</h3>
              
              {/* Description */}
              <p className="text-gray-300 text-center mb-5">{service.description}</p>
              
              {/* Benefits Badge */}
              <div className="mb-4 mx-auto w-fit px-4 py-2 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-full border border-purple-500/20 text-center text-sm">
                <Zap className="w-4 h-4 inline mr-1 text-yellow-400" />
                <span className="text-white">{service.benefits}</span>
              </div>
              
              {/* Features - Enhanced with better icons */}
              <div className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-200">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* Elite Status Badge - New addition */}
              <div className="mb-5 text-center">
                <div className="inline-flex items-center px-3 py-1 bg-black/30 rounded-full border border-purple-500/30">
                  <Shield className="w-3 h-3 mr-1 text-purple-400" />
                  <span className="text-xs text-purple-300">Limited Availability Access</span>
                </div>
              </div>
              
              {/* Call to Action - Enhanced with better animation */}
              <div className="mt-6 text-center">
                <button 
                  className="py-3 px-6 bg-white/10 hover:bg-purple-500/30 rounded-lg transition-all duration-300 text-white flex items-center justify-center mx-auto group cosmic-glow"
                  onClick={() => scrollToServices()}
                >
                  <span>Deploy Strategic Advantage</span>
                  <ChevronRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
            
            {/* Subtle corner accents */}
            <div className="absolute top-0 right-0 h-10 w-10 border-t-2 border-r-2 border-purple-500/0 rounded-tr-lg opacity-0 group-hover:opacity-100 group-hover:border-purple-500/30 transition-all duration-500"></div>
            <div className="absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-purple-500/0 rounded-bl-lg opacity-0 group-hover:opacity-100 group-hover:border-purple-500/30 transition-all duration-500"></div>
          </div>
        ))}
      </div>
      
      {/* Trust badges section - New addition */}
      <div className="mt-10 grid grid-cols-3 gap-4 text-center">
        <div className="flex flex-col items-center">
          <Award className="w-6 h-6 text-amber-400 mb-2" />
          <span className="text-xs text-gray-400">Industry Leading</span>
          <span className="text-sm text-white font-medium">385% ROI</span>
        </div>
        <div className="flex flex-col items-center">
          <Shield className="w-6 h-6 text-blue-400 mb-2" />
          <span className="text-xs text-gray-400">Enterprise Security</span>
          <span className="text-sm text-white font-medium">SOC2 Certified</span>
        </div>
        <div className="flex flex-col items-center">
          <Rocket className="w-6 h-6 text-purple-400 mb-2" />
          <span className="text-xs text-gray-400">Implementation Time</span>
          <span className="text-sm text-white font-medium">4 Hours</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceCards;