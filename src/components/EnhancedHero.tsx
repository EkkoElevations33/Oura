import React, { useState, useEffect, useRef } from 'react';
import { Rocket, CheckCircle, ArrowRight, Shield, Users, TrendingUp, Clock, Zap, Database, Cpu, Lightbulb, Award, Infinity, Home as Comet, BarChart3, CheckCircle as Check, TrendingUp as Growth, Trophy, Quote, Briefcase, Medal, FileCheck, Lock, Zap as Lightning, Database as Data, LineChart, PieChart, AreaChart, ArrowRight as Arrow, Rocket as RocketIcon, Globe, ChevronUp, MessageSquare } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';
import CallToActionButton from './CallToActionButton';

const EnhancedHero: React.FC = () => {
  const [currentTagline, setCurrentTagline] = useState(0);
  const rotationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  
  // Enhanced headlines with stronger CTAs
  const taglines = [
    "Unlock Your Hidden Competitive Edge Now With Ekko Elevations!",
    "Dominate Your Industry's Untapped Market Potential With Ekko Elevations!",
    "Transform Challenges Into Strategic Growth Opportunities With Ekko Elevations!",
    "Accelerate Success While Competitors Fall Behind With Ekko Elevations!",
    "Maximize ROI Through Revolutionary AI Technology With Ekko Elevations!"
  ];
  
  const { openTrialModal, scrollToSection, openStrategicConsultation } = useModal();
  
  // Competitive advantages as cards
  const advantageCards = [
    {
      icon: Clock,
      title: "Time-to-Value Acceleration",
      description: "4-hour setup vs. industry average of 6+ weeks",
    },
    {
      icon: Users,
      title: "Customer Experience Revolution",
      description: "92% first-contact resolution rate vs. 67% industry average",
    },
    {
      icon: Shield,
      title: "Risk Elimination Framework",
      description: "Limited access for qualifying businesses only",
    },
    {
      icon: Cpu,
      title: "Cognitive Processing Superiority",
      description: "Neural processing handles 97% of complex inquiries",
    },
    {
      icon: Zap,
      title: "Operational Capacity Multiplier",
      description: "One AI deployment = 5.7 full-time traditional agents",
    },
    {
      icon: Database,
      title: "Knowledge Ecosystem Advantage",
      description: "Self-optimizing system improves by 3% week-over-week",
    }
  ];
  
  // Tagline rotation with pause on hover - adjusted to 3 seconds per headline
  useEffect(() => {
    if (!isPaused) {
      rotationIntervalRef.current = window.setInterval(() => {
        setCurrentTagline((prev) => (prev + 1) % taglines.length);
      }, 3000); // 3 seconds per headline as required
    }
    
    return () => {
      if (rotationIntervalRef.current) {
        window.clearInterval(rotationIntervalRef.current);
      }
    };
  }, [isPaused, taglines.length]);
  
  const handleMouseEnter = () => {
    setIsPaused(true);
    if (rotationIntervalRef.current) {
      window.clearInterval(rotationIntervalRef.current);
    }
  };
  
  const handleMouseLeave = () => {
    setIsPaused(false);
  };
  
  return (
    <header id="hero" className="space-header relative overflow-hidden pt-12 pb-16 sm:py-20 px-4">
      {/* Enhanced Background with Faded Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 to-indigo-900/30"></div>
        <div className="cosmic-rays"></div>
        <div className="cosmic-nebula-1"></div>
        <div className="cosmic-nebula-2"></div>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background-dark to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-6 sm:mb-8 mt-8 sm:mt-10">
          <EnhancedHeadline 
            tag="h1"
            effect="glitch"
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 sm:mb-6 font-space drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
          >
            Seize The Pinnacle Of Market Dominance Now
          </EnhancedHeadline>
          
          <div 
            className="headline-rotation mb-6 sm:mb-8"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {taglines.map((tagline, index) => (
              <div 
                key={index}
                className={`headline-item ${index === currentTagline ? 'active' : ''} ${isPaused ? 'pause-animation' : ''}`}
              >
                <p className="text-xl sm:text-2xl text-purple-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Competitive Advantages as mini cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto mb-10">
          {advantageCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div 
                key={index} 
                className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 transition-all duration-300 hover:bg-white/10 hover:border-purple-500/30 hover:transform hover:translate-y-[-2px] hover:shadow-lg hover:shadow-purple-500/5"
              >
                <div className="flex items-start">
                  <div className="mr-3 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-purple-500/15 flex items-center justify-center">
                      <Icon size={16} className="text-purple-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-1 text-white">{card.title}</h3>
                    <p className="text-xs text-gray-300 leading-tight">{card.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Button with Strategic Consultation option */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row md:justify-center gap-3 max-w-xl mx-auto mb-6">
          <CallToActionButton
            text="Talk to 24/7 Receptionist Now"
            phoneNumber="16614510575"
            className="py-3 text-white font-medium flex items-center justify-center"
          />
          
          <button 
            onClick={openStrategicConsultation}
            className="cosmic-btn py-3 flex items-center justify-center cosmic-btn-pulse"
          >
            Schedule Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          
          <button 
            onClick={() => scrollToSection('pricing')}
            className="cosmic-btn-secondary py-3 flex items-center justify-center bg-white/5 transition-all duration-300 hover:bg-purple-500/10 border border-purple-500/20"
          >
            Create Custom Bundle
            <Package className="ml-2 h-5 w-5" />
          </button>
          
          <button 
            onClick={() => scrollToSection('pricing')}
            className="cosmic-btn-secondary py-3 flex items-center justify-center transition-all duration-300 hover:bg-indigo-500/10 border-2 border-indigo-500/30"
          >
            View Pricing
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
        
        <div className="text-center mt-3 sm:mt-4">
          <p className="text-sm text-gray-400 flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
            While competitors remain stuck, our clients achieve 385% ROI in weeks
            <span className="mx-3">•</span>
            <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
            Prepare for Launch 🚀
          </p>
        </div>
      </div>
    </header>
  );
};

export default EnhancedHero;