import React, { useState } from 'react';
import { ArrowRight, Rocket, Star, Shield, Zap, Package, Award, Users, Target, CloudLightning, MessageSquare, Globe, Phone, Mail, Edit, CheckCircle, Share2 } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';
import CustomDropdown from './CustomDropdown';
import EnhancedServicesModal from './EnhancedServicesModal';
import { submitNeuralAdvantageForm, sendNeuralAdvantageWebhook } from '../utils/webhookService';

/**
 * Send form data to Make.com webhook
 * @param formData - The captured form data from the service modal
 * @returns Promise with webhook response
 */
const sendToMakeWebhook = async (formData: Record<string, any>) => {
  const WEBHOOK_URL = 'https://hook.us2.make.com/7a3tpkobab3x3rq4zn7l7pujpokyxf96';
  
  try {
    console.log('🚀 Sending enhanced service data to Make.com webhook:', formData);
    
    // Create structured payload for Make.com
    const payload = {
      full_name: formData.name || '',
      email_address: formData.email || '',
      phone_number: formData.phone || '',
      additional_requirements: formData.additionalNotes || '',
      service_type: formData.serviceType || '',
      timestamp: new Date().toISOString(),
      form_source: 'enhance_core_service',
      submission_id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    console.log('📦 Webhook payload:', payload);
    
    // Create abort controller for timeout handling (10 seconds)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    try {
      // Send POST request to Make.com webhook
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Source': 'enhance-core-service-form'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      
      // Clear timeout
      clearTimeout(timeoutId);
      
      console.log('📡 Webhook response status:', response.status);
      
      // Parse response
      const responseText = await response.text();
      console.log('📥 Webhook response:', responseText);
      
      let responseData;
      try {
        responseData = responseText ? JSON.parse(responseText) : null;
      } catch (e) {
        responseData = responseText;
      }
      
      if (response.ok) {
        console.log('✅ Webhook sent successfully to Make.com');
        return { success: true, data: responseData };
      } else {
        console.warn('⚠️ Webhook returned non-OK status:', response.status);
        return { success: false, error: `HTTP ${response.status}`, data: responseData };
      }
    } catch (error) {
      // Clear timeout
      clearTimeout(timeoutId);
      
      // Handle specific error types
      if (error instanceof DOMException && error.name === 'AbortError') {
        console.warn('⏰ Webhook request timed out after 10 seconds');
        return { success: false, error: 'Timeout' };
      }
      
      console.error('🔥 Webhook network error:', error);
      throw error;
    }
  } catch (error) {
    console.error('💥 Webhook error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

const EnhancedServicesSection: React.FC = () => {
  const { openTrialModal, scrollToSection } = useModal();
  
  // State for modal controls
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  
  // State to track selected pricing tiers for each service
  const [selectedTiers, setSelectedTiers] = useState({
    website: 'basic',
    receptionist: 'basic',
    chatbot: 'basic',
  });

  // Pricing data for each service and tier
  const pricingTiers = {
    website: {
      basic: { price: 199.99, label: 'Basic Plan' },
      professional: { price: 299.99, label: 'Pro Plan' },
      enterprise: { price: 374.99, label: 'Enterprise Plan' },
    },
    receptionist: {
      basic: { price: 149.99, label: 'Basic Plan' },
      professional: { price: 249.99, label: 'Pro Plan' },
      enterprise: { price: 399.99, label: 'Enterprise Plan' },
    },
    chatbot: {
      basic: { price: 74.99, label: 'Basic Plan' },
      professional: { price: 124.99, label: 'Pro Plan' },
      enterprise: { price: 199.99, label: 'Enterprise Plan' },
    },
  };

  // Handle tier selection change
  const handleTierChange = (service: 'website' | 'receptionist' | 'chatbot', tier: string) => {
    setSelectedTiers(prev => ({
      ...prev,
      [service]: tier
    }));
  };

  // Handle "Start Now" button click with webhook integration
  const handleServiceStart = async (serviceName: string) => {
    setSelectedService(serviceName);
    
    // Only open the modal - webhook will be triggered after successful form submission
    setIsModalOpen(true);
  };

  // Format price with dollar sign and optional /mo suffix
  const formatPrice = (price: number, isMonthly: boolean = false) => {
    return `$${price.toFixed(2)}${isMonthly ? '/mo' : ''}`;
  };
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-white/5 border border-purple-500/30">
          <MessageSquare className="w-4 h-4 mr-2 text-purple-400" />
          <span className="text-sm font-medium text-purple-300">COMPREHENSIVE SOLUTIONS</span>
        </div>
        
        <EnhancedHeadline
          tag="h2"
          effect="gradient"
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
        >
          Service-Specific Transformations
        </EnhancedHeadline>
        
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Each service is designed to deliver maximum business impact and ROI.
        </p>
      </div>
      
      {/* Core Services - 3 column layout */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {/* Website Creation */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-purple-500/20 transition-all duration-500 hover:border-purple-500/40 hover:translate-y-[-5px] hover:shadow-xl">
          <div className="p-6">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center mr-4">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Website Creation</h3>
            </div>
            
            <ul className="space-y-4 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">24/7 lead capture system that never sleeps</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Mobile-optimized for perfect experience on all devices</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">SEO-powered to dominate local search results</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Conversion-optimized design that turns visitors into customers</span>
              </li>
            </ul>
            
            <div className="p-3 bg-green-500/10 rounded-lg text-center border border-green-500/30 mb-6">
              <p className="text-green-400 font-medium">
                Average conversion improvement: 340%
              </p>
            </div>
            
            <div className="mt-6 mb-4">
              <div className="text-sm text-gray-300 mb-2">Starting from</div>
              <CustomDropdown
                options={[
                  { value: 'basic', label: `Basic Plan: $${pricingTiers.website.basic.price.toFixed(2)}` },
                  { value: 'professional', label: `Pro Plan: $${pricingTiers.website.professional.price.toFixed(2)}` },
                  { value: 'enterprise', label: `Enterprise Plan: $${pricingTiers.website.enterprise.price.toFixed(2)}` }
                ]}
                value={selectedTiers.website}
                onChange={(value) => handleTierChange('website', value)}
              />
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-white font-bold">
                {formatPrice(pricingTiers.website[selectedTiers.website as keyof typeof pricingTiers.website].price)}
              </div>
              <button 
                onClick={() => scrollToSection('pricing-section')}
                className="py-2 px-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-white flex items-center transition-colors"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* AI Receptionist */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-purple-500/20 transition-all duration-500 hover:border-purple-500/40 hover:translate-y-[-5px] hover:shadow-xl">
          <div className="p-6">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center mr-4">
                <Phone className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Receptionist</h3>
            </div>
            
            <ul className="space-y-4 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Never miss another important call or lead opportunity</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Automatic lead qualification and prioritization</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Seamless appointment booking and calendar integration</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Call transcriptions with sentiment analysis</span>
              </li>
            </ul>
            
            <div className="p-3 bg-green-500/10 rounded-lg text-center border border-green-500/30 mb-6">
              <p className="text-green-400 font-medium">
                Average missed call reduction: 98%
              </p>
            </div>
            
            <div className="mt-6 mb-4">
              <div className="text-sm text-gray-300 mb-2">Starting from</div>
              <CustomDropdown
                options={[
                  { value: 'basic', label: `Basic Plan: $${pricingTiers.receptionist.basic.price.toFixed(2)}/mo` },
                  { value: 'professional', label: `Pro Plan: $${pricingTiers.receptionist.professional.price.toFixed(2)}/mo` },
                  { value: 'enterprise', label: `Enterprise Plan: $${pricingTiers.receptionist.enterprise.price.toFixed(2)}/mo` }
                ]}
                value={selectedTiers.receptionist}
                onChange={(value) => handleTierChange('receptionist', value)}
              />
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-white font-bold">
                {formatPrice(pricingTiers.receptionist[selectedTiers.receptionist as keyof typeof pricingTiers.receptionist].price, true)}
              </div>
              <button 
                onClick={() => scrollToSection('pricing-section')}
                className="py-2 px-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-white flex items-center transition-colors"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* AI Chatbots */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-purple-500/20 transition-all duration-500 hover:border-purple-500/40 hover:translate-y-[-5px] hover:shadow-xl">
          <div className="p-6">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600/20 to-blue-600/20 flex items-center justify-center mr-4">
                <MessageSquare className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Chatbots</h3>
            </div>
            
            <ul className="space-y-4 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Instant customer support available 24/7/365</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Intelligent lead nurturing and qualification</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Conversion optimization through guided sales processes</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Integration with your CRM and support systems</span>
              </li>
            </ul>
            
            <div className="p-3 bg-green-500/10 rounded-lg text-center border border-green-500/30 mb-6">
              <p className="text-green-400 font-medium">
                Average inquiry handling improvement: 289%
              </p>
            </div>
            
            <div className="mt-6 mb-4">
              <div className="text-sm text-gray-300 mb-2">Starting from</div>
              <CustomDropdown
                options={[
                  { value: 'basic', label: `Basic Plan: $${pricingTiers.chatbot.basic.price.toFixed(2)}/mo` },
                  { value: 'professional', label: `Pro Plan: $${pricingTiers.chatbot.professional.price.toFixed(2)}/mo` },
                  { value: 'enterprise', label: `Enterprise Plan: $${pricingTiers.chatbot.enterprise.price.toFixed(2)}/mo` }
                ]}
                value={selectedTiers.chatbot}
                onChange={(value) => handleTierChange('chatbot', value)}
              />
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-white font-bold">
                {formatPrice(pricingTiers.chatbot[selectedTiers.chatbot as keyof typeof pricingTiers.chatbot].price, true)}
              </div>
              <button 
                onClick={() => scrollToSection('pricing-section')}
                className="py-2 px-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-white flex items-center transition-colors"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bonus Services Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30">
          <Star className="w-4 h-4 mr-2 text-amber-400 fill-amber-400" />
          <span className="text-sm font-medium text-amber-300">BONUS SERVICES</span>
        </div>
        <h3 className="text-3xl font-bold mb-4 cosmic-gradient-text">
          Enhance Your Core Services
        </h3>
        <p className="text-lg text-gray-200 max-w-3xl mx-auto">
          Amplify your results with these powerful complementary solutions designed to maximize your business impact
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Social Media Marketing */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-blue-900/20 backdrop-blur-md rounded-xl overflow-hidden border border-blue-500/30 transition-all duration-500 hover:border-blue-500/50 hover:translate-y-[-5px] hover:shadow-xl relative">
          {/* Bonus Badge */}
          <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg">
            BONUS SERVICE
          </div>
          
          <div className="p-6 pt-10">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600/30 to-indigo-600/30 flex items-center justify-center mr-4">
                <Share2 className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Social Media Marketing</h3>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Our AI-powered social media strategies create engagement that converts. We analyze audience behavior patterns to deliver content that resonates and drives measurable business growth across all platforms.
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">AI-driven content creation and curation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Engagement automation with human-like interaction</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Performance analytics with conversion tracking</span>
              </li>
            </ul>
            
            <div className="flex justify-between items-center">
              <div>
                <div className="text-white font-bold">
                  $349.99/mo
                </div>
                <div className="text-indigo-300 text-sm">
                  Bundle with any core service for 20% off
                </div>
              </div>
              <button 
                onClick={() => handleServiceStart('Social Media Marketing')}
                className="py-3 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-lg text-white flex items-center transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40"
              >
                Start Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* AI Content Creation */}
        <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/20 backdrop-blur-md rounded-xl overflow-hidden border border-pink-500/30 transition-all duration-500 hover:border-pink-500/50 hover:translate-y-[-5px] hover:shadow-xl relative">
          {/* Bonus Badge */}
          <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg">
            BONUS SERVICE
          </div>
          
          <div className="p-6 pt-10">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center mr-4">
                <Edit className="w-7 h-7 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">AI Content Creation</h3>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your content strategy with our neural-powered creation engine that generates SEO-optimized, conversion-focused content tailored to your brand voice and target audience preferences.
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">SEO-optimized blog posts and articles</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Sales copy that converts at 3x industry average</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Email sequences with 47% higher open rates</span>
              </li>
            </ul>
            
            <div className="flex justify-between items-center">
              <div>
                <div className="text-white font-bold">
                  $399.99/mo
                </div>
                <div className="text-pink-300 text-sm">
                  Bundle with any core service for 20% off
                </div>
              </div>
              <button 
                onClick={() => handleServiceStart('AI Content Creation')}
                className="py-3 px-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg text-white flex items-center transition-all shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40"
              >
                Start Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Email Marketing Monetization */}
        <div className="bg-gradient-to-br from-cyan-900/40 to-teal-900/20 backdrop-blur-md rounded-xl overflow-hidden border border-teal-500/30 transition-all duration-500 hover:border-teal-500/50 hover:translate-y-[-5px] hover:shadow-xl relative md:col-span-1">
          {/* Bonus Badge */}
          <div className="absolute top-0 right-0 bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg">
            BONUS SERVICE
          </div>
          
          <div className="p-6 pt-10">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-600/30 to-cyan-600/30 flex items-center justify-center mr-4">
                <Mail className="w-7 h-7 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Email Marketing Monetization</h3>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your inspection expertise into recurring revenue with our specialized email system for property inspectors. Our platform creates targeted campaigns that generate leads, upsell services, and build profitable partnerships.
            </p>
            
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Automated inspection follow-ups with service upsells</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Real estate agent referral & partnership systems</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Seasonal promotion templates with 62% conversion rate</span>
              </li>
            </ul>
            
            <div className="flex justify-between items-center">
              <div>
                <div className="text-white font-bold">
                  $299.99/mo
                </div>
                <div className="text-teal-300 text-sm">
                  Bundle with any core service for 20% off
                </div>
              </div>
              <button 
                onClick={() => handleServiceStart('Email Marketing Monetization')}
                className="py-3 px-5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 rounded-lg text-white flex items-center transition-all shadow-lg shadow-teal-900/20 hover:shadow-teal-900/40"
              >
                Start Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bundle Call-to-Action */}
      <div className="mt-12 bg-gradient-to-br from-amber-900/20 to-amber-900/5 backdrop-blur-md rounded-xl p-6 border border-amber-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
        
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h4 className="text-xl font-bold mb-2 text-white">Ultimate Neural Business Growth Bundle</h4>
            <p className="text-gray-300">
              Combine any core service with bonus services for maximum impact and save up to <span className="text-amber-400 font-bold">30% on your total package</span>
            </p>
          </div>
          <button
            onClick={() => {
              // Smooth scroll to Services section
              const servicesSection = document.getElementById('services');
              if (servicesSection) {
                servicesSection.scrollIntoView({ 
                  behavior: 'smooth',
                  block: 'start' 
                });
              }
            }}
            aria-label="Scroll to Services section"
            role="button"
            className="whitespace-nowrap py-3 px-6 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 rounded-lg text-white font-medium transition-all shadow-lg flex items-center"
          >
            <Package className="mr-2 h-5 w-5" />
            View Our Services
          </button>
        </div>
      </div>
      
      {/* Enhanced Services Modal */}
      <EnhancedServicesModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceType={selectedService}
      />
    </div>
  );
};

export default EnhancedServicesSection;