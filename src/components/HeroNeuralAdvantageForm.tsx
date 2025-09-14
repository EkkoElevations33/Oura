import React, { useState, useRef } from 'react';
import { ArrowRight, Check, AlertCircle, Brain } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { sendNeuralAdvantageToMakeCom } from '../utils/neuralWebhookService';

interface HeroNeuralAdvantageFormProps {
  onSubmit?: (data: Record<string, string>) => void;
  onSuccess?: (data: Record<string, string>) => void;
  trackingSource?: string;
  onError?: (message: string) => void;
  className?: string;
}

/**
 * Hero Neural Advantage Form Component - Exact replica of hero section form
 */
const HeroNeuralAdvantageForm: React.FC<HeroNeuralAdvantageFormProps> = ({
  onSubmit,
  onSuccess,
  trackingSource = 'hero-section',
  onError,
  className = ''
}) => {
  const { openTrialModal } = useModal();
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '', 
    email: '',
    phoneNumber: '',
    serviceType: '',
    additionalNotes: ''
  });
  
  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Refs
  const formRef = useRef<HTMLFormElement>(null);
  
  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error message when field is changed
    if (errorMessage) {
      setErrorMessage('');
      setSubmitStatus('idle');
    }
  };
  
  // Form validation
  const validateForm = (): boolean => {
    // Reset error state
    setErrorMessage('');
    
    // Check required fields
    if (!formData.firstName.trim()) {
      setErrorMessage('First Name is required');
      return false;
    }
    
    if (!formData.lastName.trim()) {
      setErrorMessage('Last Name is required');
      return false;
    }
    
    if (!formData.email.trim()) {
      setErrorMessage('Email is required');
      return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return false;
    }
    
    if (!formData.phoneNumber.trim()) {
      setErrorMessage('Phone Number is required');
      return false;
    }
    
    if (!formData.serviceType) {
      setErrorMessage('Please select a service type');
      return false;
    }
    
    return true;
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      console.log('🎯 Hero Neural Advantage form submission started');
      
      // Prepare webhook payload
      const submissionData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        serviceType: formData.serviceType,
        additionalNotes: formData.additionalNotes,
        formId: 'hero-neural-advantage-form',
        formName: 'Hero Neural Advantage Exploration',
        section: 'Hero Section'
      };
      
      // Send to Make.com webhook
      const makeComResult = await sendNeuralAdvantageToMakeCom(submissionData);
      
      if (!makeComResult.success) {
        console.warn('⚠️ Make.com webhook failed but continuing:', makeComResult.message);
      } else {
        console.log('✅ Make.com webhook submission successful');
      }
      
      // Call onSubmit callback if provided
      if (typeof onSubmit === 'function') {
        onSubmit(formData);
      }
      
      // Show success state
      console.log('🎉 Hero form submission completed successfully');
      setSubmitStatus('success');
      
      // Store user data in localStorage
      localStorage.setItem('user_firstName', formData.firstName);
      localStorage.setItem('user_lastName', formData.lastName);
      localStorage.setItem('user_email', formData.email);
      localStorage.setItem('user_phoneNumber', formData.phoneNumber);
      
      // Call onSuccess callback if provided
      if (typeof onSuccess === 'function') {
        onSuccess(formData);
      } else {
        // Default success handler
        setTimeout(() => {
          openTrialModal();
        }, 1500);
      }
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: '',
          serviceType: '',
          additionalNotes: ''
        });
      }, 2000);
    } catch (error) {
      console.error('💥 Hero form submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'An unexpected error occurred');
      setSubmitStatus('error');
      
      // Call onError callback if provided
      if (typeof onError === 'function') {
        onError(error instanceof Error ? error.message : 'An unexpected error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`hero-neural-advantage-form ${className}`}>
      {/* Hero-style Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
          <span className="text-sm font-medium bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text text-transparent">NEURAL ADVANTAGE</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-4 cosmic-gradient-text font-space">
          Explore Your Neural Advantage
        </h2>
        
        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Discover how our advanced neural solutions can transform your business operations and drive unprecedented growth.
        </p>
      </div>

      {/* Success message with hero styling */}
      {submitStatus === 'success' && (
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-500/30 rounded-xl p-6 mb-8 animate-fadeIn relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-emerald-500/5 animate-pulse"></div>
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
              <Check className="text-green-400" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Neural Advantage Activated!</h3>
            <p className="text-green-300">
              Your neural transformation journey begins now. Our specialist will contact you within 5 minutes.
            </p>
          </div>
        </div>
      )}
      
      {/* Error message with hero styling */}
      {submitStatus === 'error' && (
        <div className="bg-gradient-to-br from-red-500/20 to-pink-500/10 border border-red-500/30 rounded-xl p-6 mb-8 animate-fadeIn relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5"></div>
          <div className="relative z-10 flex items-start">
            <AlertCircle className="text-red-400 mr-3 mt-1 flex-shrink-0" size={24} />
            <div>
              <h4 className="text-red-300 font-semibold mb-1">Error Processing Request</h4>
              <p className="text-red-200">{errorMessage}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Form with hero styling */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label 
              className="block text-sm font-medium text-purple-200 mb-2 font-space" 
              htmlFor="firstName"
            >
              First Name <span className="text-purple-400">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
              placeholder="Your first name"
              required
            />
          </div>

          {/* Last Name */}
          <div>
            <label 
              className="block text-sm font-medium text-purple-200 mb-2 font-space" 
              htmlFor="lastName"
            >
              Last Name <span className="text-purple-400">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
              placeholder="Your last name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label 
              className="block text-sm font-medium text-purple-200 mb-2 font-space" 
              htmlFor="email"
            >
              Email Address <span className="text-purple-400">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
              placeholder="your.email@example.com"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label 
              className="block text-sm font-medium text-purple-200 mb-2 font-space" 
              htmlFor="phoneNumber"
            >
              Phone Number <span className="text-purple-400">*</span>
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
              placeholder="(123) 456-7890"
              required
            />
          </div>
        </div>

        {/* Service Type */}
        <div>
          <label 
            className="block text-sm font-medium text-purple-200 mb-2 font-space" 
            htmlFor="serviceType"
          >
            Service Type <span className="text-purple-400">*</span>
          </label>
          <select
            id="serviceType"
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
            required
          >
            <option value="" disabled>Select a service type</option>
            <option value="website">Website Design & Development</option>
            <option value="receptionist">A.I Receptionist Services</option>
            <option value="chatbot">A.I Chatbot Services</option>
            <option value="social">Social Media Marketing and Management</option>
            <option value="content">Content Creation & Copywriting</option>
            <option value="email">Email Marketing Automation</option>
            <option value="multiple">Multiple Services (Custom Package)</option>
          </select>
        </div>

        {/* Additional Notes */}
        <div>
          <label 
            className="block text-sm font-medium text-purple-200 mb-2 font-space" 
            htmlFor="additionalNotes"
          >
            Additional Notes
          </label>
          <textarea
            id="additionalNotes"
            name="additionalNotes"
            value={formData.additionalNotes}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg resize-none"
            placeholder="Any special requirements or comments"
            rows={4}
          />
        </div>
        
        {/* Hero-style submit button */}
        <button
          type="submit"
          disabled={isSubmitting || submitStatus === 'success'}
          className="neural-button-stardust neural-3d neural-magnetic group relative overflow-hidden rounded-lg px-8 py-5 font-medium text-white shadow-xl transition-all duration-300 hover:shadow-neon hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto neural-submit-button font-space"
        >
          {/* Animated background gradient - exactly matching hero section */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7] via-indigo-600 to-[#B829F7] bg-size-200 bg-pos-0 transition-all duration-500 group-hover:bg-pos-100 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA3NSIvPjwvc3ZnPg==')]"></div>
          
          {/* Shine effect on hover */}
          <div className="absolute inset-0 w-1/3 bg-white/30 skew-x-30 -translate-x-full group-hover:translate-x-[400%] transition-all duration-1000 ease-in-out"></div>
          
          <div className="relative z-10 flex items-center">
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="font-space tracking-wide">Processing Neural Advantage...</span>
            </>
          ) : submitStatus === 'success' ? (
            <>
              <Check className="mr-2 h-5 w-5" />
              <span className="font-space tracking-wide">Neural Advantage Activated</span>
            </>
          ) : (
            <>
              <Brain className="mr-2 h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
              <span className="font-space tracking-wide">Explore Your Neural Advantage</span>
              <ArrowRight className="ml-3 h-5 w-5" />
            </>
          )}
          </div>
          
          {/* Pulsing glow effect */}
          <div className="absolute inset-0 -z-10 rounded-xl blur-xl opacity-60 transition-all duration-1000 group-hover:opacity-100 bg-gradient-to-r from-[#B829F7] to-indigo-600"></div>
        </button>

        {/* Hero-style form footer */}
        <div className="mt-6 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400 mb-4">
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              <span>5-minute response time</span>
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              <span>100% secure & confidential</span>
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              <span>No commitment required</span>
            </div>
          </div>
          
        <p className="text-xs text-gray-400">
          By submitting this form, you agree to our <a href="#" className="text-purple-400 hover:text-purple-300 underline transition-colors">Privacy Policy</a> and <a href="#" className="text-purple-400 hover:text-purple-300 underline transition-colors">Terms of Service</a>.
        </p>
        </div>
      </form>
    </div>
  );
};

export default HeroNeuralAdvantageForm;