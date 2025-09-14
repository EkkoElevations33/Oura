import React, { useState, useRef, useEffect } from 'react';
import PricingTables from './PricingTables';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';
import ServiceCards from './ServiceCards';
import { ArrowRight, Rocket, FileIcon as FireIcon, Zap, Shield, Clock, Users, Target, CloudLightning, MessageSquare, Rocket as RocketIcon, Star, Award, Users as UsersIcon, Package, Mail, Share2, Edit, CheckCircle } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import PurchaseButton from './PurchaseButton';
import PhoneButtonWithHaptics from './PhoneButtonWithHaptics';
import CollapsibleServiceCard from './CollapsibleServiceCard';
import MobileServiceAccordion from './MobileServiceAccordion';
import EnhancedServicesSection from './EnhancedServicesSection';
import '../styles/collapsible-cards.css';
import EmailMarketingService from './EmailMarketingService';

interface BonusServiceProps {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  price: string;
  discountText: string;
  color: string;
  onClick?: () => void;
}

const BonusServiceCard: React.FC<BonusServiceProps> = ({
  icon: Icon,
  title,
  description,
  features,
  price,
  discountText,
  color,
  onClick
}) => {
  return (
    <div className={`bg-gradient-to-br from-${color}-900/40 to-${color}-900/20 backdrop-blur-md rounded-xl overflow-hidden border border-${color}-500/30 transition-all duration-500 hover:border-${color}-500/50 hover:translate-y-[-5px] hover:shadow-xl relative`}>
      {/* Bonus Badge */}
      <div className={`absolute top-0 right-0 bg-gradient-to-r from-${color}-600 to-${color}-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg`}>
        BONUS SERVICE
      </div>
      
      <div className="p-6 pt-10">
        <div className="flex items-center mb-6">
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br from-${color}-600/30 to-${color}-600/30 flex items-center justify-center mr-4`}>
            <Icon className={`w-7 h-7 text-${color}-400`} />
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        
        <p className="text-gray-300 mb-6 leading-relaxed">
          {description}
        </p>
        
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="flex justify-between items-center">
          <div>
            <div className="text-white font-bold">
              {price}
            </div>
            <div className={`text-${color}-300 text-sm`}>
              {discountText}
            </div>
          </div>
          <button 
            onClick={onClick}
            className={`py-3 px-5 bg-gradient-to-r from-${color}-600 to-${color}-500 hover:from-${color}-700 hover:to-${color}-600 rounded-lg text-white flex items-center transition-all shadow-lg shadow-${color}-900/20 hover:shadow-${color}-900/40`}
          >
            Start Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const { openTrialModal } = useModal();
  
  return (
    <section id="services" className="py-16 sm:py-24 px-4 bg-background-light/10 relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-full h-full bg-gradient-to-br from-purple-900/10 to-indigo-900/10 animate-pulse"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      </div>
      
      {/* Enhanced Services Section */}
      <EnhancedServicesSection />

      {/* Pricing tables section with enhanced urgency elements */}
      <div id="pricing-section" className="relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
            <Star className="w-4 h-4 mr-2 text-purple-400 fill-purple-400/30" />
            <span className="text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-indigo-200">INDUSTRY-LEADING SOLUTIONS</span>
          </div>
          
          <h3 className="text-4xl md:text-5xl font-bold mb-6 cosmic-gradient-text">Transformative Core Solutions</h3>
          
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl text-gray-200">For over a decade, we've pioneered AI-driven business transformation with our industry-leading core solutions, delivering proven ROI that outperforms traditional approaches by an average of <span className="text-white font-semibold">385%</span>.</p>
            
            <p className="text-lg text-gray-300">Our proprietary neural framework seamlessly integrates with your existing operations, eliminating implementation barriers that plague conventional solutions. While competitors struggle with months-long deployments, our clients achieve measurable competitive advantages in just <span className="text-white font-semibold">4 hours</span>, capturing market opportunities others miss.</p>
            
            <div className="pt-4">
              <p className="text-purple-300 font-medium inline-flex items-center border border-purple-500/30 bg-purple-500/10 px-4 py-2 rounded-lg">
                <Zap className="w-4 h-4 mr-2 text-purple-400" />
                Select your ideal configuration below to begin your strategic transformation
              </p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden bg-gradient-to-br from-background-dark/90 to-purple-900/20 backdrop-blur-md rounded-xl border border-purple-500/30 shadow-xl p-6">
          {/* Animated background effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          </div>
          
          <PricingTables />
        </div>
      </div>
      
      {/* Enhanced CTA Section */}
      <div className="mt-16 sm:mt-24 relative">
        {/* Animated attention-grabbing elements */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-24 bg-gradient-to-b from-transparent via-purple-500/30 to-transparent animate-pulse"></div>
        </div>
        
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-40 h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-background-dark/0 to-background-dark/0"></div>
        
        {/* Content */}
        <div className="relative z-10 bg-gradient-to-br from-background-dark/80 to-purple-900/10 backdrop-blur-md rounded-xl border border-purple-500/30 p-8 shadow-2xl transform transition-all hover:shadow-purple-500/20 hover:border-purple-500/40">
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-purple-500/50 rounded-tl-lg"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-purple-500/50 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-purple-500/50 rounded-bl-lg"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-purple-500/50 rounded-br-lg"></div>
          
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl sm:text-4xl font-bold mb-6 relative">
              <span className="inline-block cosmic-gradient-text animate-pulse">Don't Let Competitors Outpace You</span>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                <div className="w-0.5 h-6 bg-gradient-to-b from-transparent to-purple-500"></div>
              </div>
              <span className="block text-white mt-2">Secure Your Market Advantage Today</span>
            </h3>
            
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative">
              While you consider options, your competitors are already implementing our solutions and gaining market share. 
              <span className="block mt-2 font-medium text-white">The opportunity cost of waiting is <span className="animate-pulse text-[#8A2BE2] font-bold">$7,000 per month</span> in lost revenue.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                onClick={openTrialModal}
                className="premium-cta-button group relative overflow-hidden rounded-lg px-8 py-5 w-full sm:w-auto font-bold text-lg text-white shadow-xl transition-all duration-300 animate-pulse"
                style={{
                  background: 'linear-gradient(135deg, #785BFA, #6349D5)',
                  boxShadow: '0 4px 15px rgba(107, 76, 230, 0.35), 0 8px 25px rgba(107, 76, 230, 0.2)',
                  animation: 'pulse 2s infinite'
                }}
              >
                <div className="absolute inset-0 w-1/3 bg-white/10 skew-x-[45deg] -translate-x-full group-hover:translate-x-[300%] transition-all duration-1000 ease-in-out"></div>
                <div className="relative z-10 flex items-center justify-center">
                  <span>Initiate Strategic Advantage</span>
                  <Rocket className="ml-3 h-5 w-5 group-hover:animate-bounce-subtle" />
                </div>
              </button>
              
              <PhoneButtonWithHaptics 
                phoneNumber="16614510575"
                text="Talk to AI Strategist Now"
                className="w-full sm:w-auto relative overflow-hidden"
              />
            </div>
            
            {/* Limited slots indicator */}
            <div className="mt-4 inline-block px-3 py-1 bg-yellow-400/20 text-yellow-300 text-sm rounded-full animate-pulse">
              <span className="font-medium">Only 3 slots remaining today</span>
            </div>
            
            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-400">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-1 text-green-400" />
                <span>100% Risk-Free Guarantee</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1 text-green-400" />
                <span>4-Hour Implementation</span>
              </div>
              <div className="flex items-center">
                <Zap className="h-4 w-4 mr-1 text-green-400" />
                <span>ROI in 30 Days or Less</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;