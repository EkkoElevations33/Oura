import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, Bitcoin, AlertCircle, ShieldCheck, Lock, Rocket, DollarSign, Apple, ChevronDown, ChevronUp, Check, ArrowRight } from 'lucide-react';
import { sendToMakeWebhook, validateFields, sanitizeData, MakeWebhookPayload } from '../utils/makeWebhook';
import EnhancedHeadline from '../components/EnhancedHeadline';
import SparkleEffect from '../components/animations/SparkleEffect';
import { playSound, preloadSounds } from '../utils/sound';

interface LocationState {
  serviceData?: {
    service_type: string;
    price: string;
    selected_plan: string;
  };
}

// Payment method types
type PaymentMethodType = 'card' | 'crypto' | 'cashapp' | 'applepay';
type CryptoType = 'bitcoin' | 'solana' | '';

// Form field interface
interface FormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  city: string;
  state: string;
  country: string;
  payment_method: PaymentMethodType;
  crypto_type: CryptoType;
  additional_requirements: string;
  agree_terms: boolean;
}

// Initial form state
const initialFormData: FormData = {
  customer_name: '',
  customer_email: '',
  customer_phone: '',
  city: '',
  state: '',
  country: '',
  payment_method: 'card',
  crypto_type: '',
  additional_requirements: '',
  agree_terms: false,
};

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceData, setServiceData] = useState<LocationState['serviceData'] | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [cryptoDropdownOpen, setCryptoDropdownOpen] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const checkoutHeaderRef = useRef<HTMLDivElement>(null);
  const cryptoRef = useRef<HTMLDivElement>(null);

  // Extract service data from location state
  useEffect(() => {
    const state = location.state as LocationState;
    
    if (state && state.serviceData) {
      setServiceData(state.serviceData);
    } else {
      // Redirect back to services page if no data is provided
      navigate('/#services', { replace: true });
    }
  }, [location.state, navigate]);

  // Close crypto dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cryptoRef.current && !cryptoRef.current.contains(event.target as Node)) {
        setCryptoDropdownOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Auto-scroll to checkout header when page loads
  useEffect(() => {
    if (checkoutHeaderRef.current) {
      // Use a small timeout to ensure all elements are properly rendered
      setTimeout(() => {
        checkoutHeaderRef.current?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start' 
        });
      }, 100);
    }
  }, []);

  // Add micro-animation to focused inputs
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('input, select, textarea')) {
        target.classList.add('input-focused');
        
        // Find the closest label and animate it
        const label = target.parentElement?.querySelector('label');
        if (label) {
          label.classList.add('label-focused');
        }
      }
    };
    
    const handleBlur = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('input, select, textarea')) {
        target.classList.remove('input-focused');
        
        // Find the closest label and remove animation
        const label = target.parentElement?.querySelector('label');
        if (label) {
          label.classList.remove('label-focused');
        }
      }
    };
    
    // Add focus and blur event listeners
    document.addEventListener('focus', handleFocus, true);
    document.addEventListener('blur', handleBlur, true);
    
    return () => {
      document.removeEventListener('focus', handleFocus, true);
      document.removeEventListener('blur', handleBlur, true);
    };
  }, []);

  // Handle form input changes with micro-animations
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    // Subtle animation for the input
    if (e.target instanceof HTMLElement) {
      e.target.classList.add('input-changed');
      setTimeout(() => {
        if (e.target instanceof HTMLElement) {
          e.target.classList.remove('input-changed');
        }
      }, 500);
    }
    
    // Handle checkbox inputs
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error for this field when changed
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle payment method selection
  const handlePaymentMethodSelect = (method: PaymentMethodType) => {
    setFormData(prev => ({
      ...prev,
      payment_method: method,
      // Reset crypto type if not selecting crypto
      crypto_type: method === 'crypto' ? prev.crypto_type : ''
    }));
    
    // Only open crypto dropdown if crypto is selected
    if (method === 'crypto') {
      setCryptoDropdownOpen(true);
    } else {
      setCryptoDropdownOpen(false);
    }
    
    // Add subtle sparkle effect
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  // Handle crypto type selection
  const handleCryptoTypeSelect = (type: CryptoType) => {
    setFormData(prev => ({
      ...prev,
      crypto_type: type
    }));
    setCryptoDropdownOpen(false);
    
    // Add subtle sparkle effect
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  // Form validation for the current step
  const validateCurrentStep = () => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      // Customer information validation
      if (!formData.customer_name.trim()) {
        newErrors.customer_name = 'Please enter your name';
      }
      
      if (!formData.customer_email.trim()) {
        newErrors.customer_email = 'Please enter your email';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customer_email)) {
        newErrors.customer_email = 'Please enter a valid email address';
      }
      
      if (!formData.customer_phone.trim()) {
        newErrors.customer_phone = 'Please enter your phone number';
      }
    } 
    else if (currentStep === 2) {
      // Location validation
      if (!formData.city.trim()) {
        newErrors.city = 'Please enter your city';
      }
      
      if (!formData.state.trim()) {
        newErrors.state = 'Please enter your state/province';
      }
      
      if (!formData.country) {
        newErrors.country = 'Please select your country';
      }
    }
    else if (currentStep === 3) {
      // Payment validation
      if (formData.payment_method === 'crypto' && !formData.crypto_type) {
        newErrors.crypto_type = 'Please select a cryptocurrency';
      }
      
      if (!formData.agree_terms) {
        newErrors.agree_terms = 'You must agree to the terms and conditions';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Move to next step
  const goToNextStep = () => {
    if (!validateCurrentStep()) return;
    
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    
    // Mark the previous step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    
    // Scroll to top of form
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Show subtle sparkle effect on step change
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  // Move to previous step
  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Complete all form validation
  const validateFullForm = () => {
    const requiredFields = [
      'customer_name', 
      'customer_email', 
      'customer_phone',
      'city', 
      'state', 
      'country'
    ];
    
    // Check required fields and validate format
    const validation = validateFields(formData, requiredFields);
    
    // Additional validation for terms agreement
    if (!formData.agree_terms) {
      validation.errors.agree_terms = 'You must agree to the terms and conditions';
    }
    
    // If crypto is selected, ensure a crypto type is also selected
    if (formData.payment_method === 'crypto' && !formData.crypto_type) {
      validation.errors.crypto_type = 'Please select a cryptocurrency';
    }
    
    setErrors(validation.errors);
    return validation.valid && formData.agree_terms && 
      !(formData.payment_method === 'crypto' && !formData.crypto_type);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    
    if (!validateFullForm()) {
      return;
    }
    
    if (!serviceData) {
      setSubmitError('Service information is missing. Please select a service plan first.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Show sparkle effect
    setShowSparkles(true);
    
    try {
      // Prepare payload for Make.com webhook
      const webhookPayload: MakeWebhookPayload = {
        service_type: serviceData.service_type,
        price: serviceData.price,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        selected_plan: serviceData.selected_plan,
        submission_date: new Date().toISOString(),
        additional_requirements: formData.additional_requirements,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        payment_method: formData.payment_method + (formData.crypto_type ? `-${formData.crypto_type}` : ''),
      };
      
      // Send data to Make.com webhook
      const result = await sendToMakeWebhook(webhookPayload);
      
      if (result.success) {
        // Redirect to confirmation page with order details
        navigate('/order-confirmation', { 
          state: { 
            orderDetails: {
              ...webhookPayload,
              transaction_id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`
            } 
          }
        });
      } else {
        setSubmitError(result.message);
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
      setShowSparkles(false);
    }
  };

  // Custom step indicator
  const StepIndicator = ({ step, label, isActive, isCompleted }: { 
    step: number; 
    label: string; 
    isActive: boolean; 
    isCompleted: boolean;
  }) => {
    return (
      <div className="flex flex-col items-center">
        <div 
          className={`relative flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold 
            ${isActive 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/20' 
              : isCompleted 
              ? 'bg-green-500 text-white' 
              : 'bg-white/10 text-gray-400'
            } transition-all duration-500 z-10`}
        >
          {isCompleted ? (
            <Check className="w-5 h-5" />
          ) : (
            <span>{step}</span>
          )}
          
          {/* Pulse effect when active */}
          {isActive && (
            <span className="absolute inset-0 rounded-full bg-purple-600 animate-ping opacity-30"></span>
          )}
        </div>
        <div className={`mt-2 text-xs font-medium ${isActive ? 'text-white' : isCompleted ? 'text-green-400' : 'text-gray-500'}`}>
          {label}
        </div>
      </div>
    );
  };

  // Payment Method Card component
  const PaymentMethodCard = ({ 
    method, 
    label, 
    icon: Icon, 
    isSelected,
    onClick,
    className = ""
  }: {
    method: PaymentMethodType;
    label: string;
    icon: React.ElementType;
    isSelected: boolean;
    onClick: () => void;
    className?: string;
  }) => {
    return (
      <div 
        onClick={onClick}
        className={`
          cursor-pointer rounded-lg border transition-all duration-300 
          ${isSelected 
            ? 'bg-purple-500/20 border-purple-500 shadow-lg shadow-purple-600/20' 
            : 'bg-white/5 border-gray-700 hover:bg-white/10 hover:border-purple-400/40'
          }
          ${className}
        `}
      >
        <div className="p-4 flex flex-col items-center justify-center h-full">
          <Icon 
            size={24} 
            className={`mb-2 ${isSelected ? 'text-purple-300' : 'text-gray-400'}`} 
          />
          <span className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-gray-300'}`}>
            {label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <div ref={checkoutHeaderRef} className="mb-8 text-center">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center text-purple-400 mb-6 hover:text-purple-300 transition-colors mx-auto"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Services
        </button>
        
        <EnhancedHeadline
          tag="h1"
          effect="glitch"
          className="text-3xl md:text-5xl mb-4"
        >
          Complete Your Offer
        </EnhancedHeadline>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg">
          Secure Your Exclusive Access Now
        </p>
      </div>
      
      {/* Progress Steps */}
      <div className="flex justify-center mb-10 relative">
        {/* Connecting line */}
        <div className="absolute top-5 left-1/2 h-0.5 bg-white/10 w-full -translate-x-1/2 -translate-y-1/2 z-0 max-w-xs"></div>
        
        {/* Highlight completed portion of the line */}
        <div 
          className="absolute top-5 left-1/2 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 -translate-x-1/2 -translate-y-1/2 z-0 transition-all duration-500 max-w-xs"
          style={{ 
            width: `${(Math.max(currentStep - 1, 0) / 2) * 100}%`,
          }}
        ></div>
        
        {/* Steps */}
        <div className="flex justify-between w-full max-w-xs">
          <StepIndicator 
            step={1} 
            label="Contact" 
            isActive={currentStep === 1} 
            isCompleted={completedSteps.includes(1)} 
          />
          
          <StepIndicator 
            step={2} 
            label="Location" 
            isActive={currentStep === 2} 
            isCompleted={completedSteps.includes(2)} 
          />
          
          <StepIndicator 
            step={3} 
            label="Payment" 
            isActive={currentStep === 3} 
            isCompleted={completedSteps.includes(3)} 
          />
        </div>
      </div>
      
      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout form */}
        <div className="lg:col-span-2">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 relative">
            {/* Sparkle effect */}
            <SparkleEffect 
              containerRef={buttonRef}
              active={showSparkles}
              count={25}
              duration={1.5}
            />
            
            {submitError && (
              <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start">
                <AlertCircle className="w-5 h-5 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-red-300 text-sm">{submitError}</p>
              </div>
            )}
            
            <form ref={formRef} onSubmit={handleSubmit} className="checkout-form payment-options-container">
              {/* Step 1: Contact Information */}
              <div className={currentStep === 1 ? 'block' : 'hidden'}>
                <h2 className="text-xl font-semibold mb-6 text-purple-200">Contact Information</h2>
                
                {/* Name */}
                <div className="mb-6 transform transition-all duration-500">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="customer_name"
                    value={formData.customer_name}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg bg-white/5 border ${
                      errors.customer_name ? 'border-red-500' : 'border-gray-700'
                    } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                    placeholder="Enter your full name"
                  />
                  {errors.customer_name && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.customer_name}</p>
                  )}
                </div>
                
                {/* Email & Phone - Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="transform transition-all duration-500" style={{transitionDelay: '100ms'}}>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="customer_email"
                      value={formData.customer_email}
                      onChange={handleChange}
                      className={`w-full p-3 rounded-lg bg-white/5 border ${
                        errors.customer_email ? 'border-red-500' : 'border-gray-700'
                      } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                      placeholder="Enter your email address"
                    />
                    {errors.customer_email && (
                      <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.customer_email}</p>
                    )}
                  </div>
                  
                  <div className="transform transition-all duration-500" style={{transitionDelay: '200ms'}}>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="customer_phone"
                      value={formData.customer_phone}
                      onChange={handleChange}
                      className={`w-full p-3 rounded-lg bg-white/5 border ${
                        errors.customer_phone ? 'border-red-500' : 'border-gray-700'
                      } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                      placeholder="Enter your phone number"
                    />
                    {errors.customer_phone && (
                      <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.customer_phone}</p>
                    )}
                  </div>
                </div>
                
                {/* Next Step Button */}
                <div className="mt-10 flex justify-end">
                  <button
                    type="button"
                    onClick={goToNextStep}
                    className="cosmic-btn py-3 px-8 flex items-center group"
                  >
                    Continue to Location
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              
              {/* Step 2: Location Information */}
              <div className={currentStep === 2 ? 'block' : 'hidden'}>
                <h2 className="text-xl font-semibold mb-6 text-purple-200">Location Information</h2>
                
                {/* City & State - Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="transform transition-all duration-500">
                    <label className="block text-sm font-medium text-gray-300 mb-1">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full p-3 rounded-lg bg-white/5 border ${
                        errors.city ? 'border-red-500' : 'border-gray-700'
                      } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                      placeholder="Enter your city"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.city}</p>
                    )}
                  </div>
                  
                  <div className="transform transition-all duration-500" style={{transitionDelay: '100ms'}}>
                    <label className="block text-sm font-medium text-gray-300 mb-1">State/Province *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className={`w-full p-3 rounded-lg bg-white/5 border ${
                        errors.state ? 'border-red-500' : 'border-gray-700'
                      } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                      placeholder="Enter your state/province"
                    />
                    {errors.state && (
                      <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.state}</p>
                    )}
                  </div>
                </div>
                
                {/* Country */}
                <div className="mb-6 transform transition-all duration-500" style={{transitionDelay: '200ms'}}>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Country *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg bg-white/5 border ${
                      errors.country ? 'border-red-500' : 'border-gray-700'
                    } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white`}
                  >
                    <option value="">Select a country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.country && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.country}</p>
                  )}
                </div>
                
                {/* Additional Requirements */}
                <div className="mb-6 transform transition-all duration-500" style={{transitionDelay: '300ms'}}>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Additional Requirements or Comments</label>
                  <textarea
                    name="additional_requirements"
                    value={formData.additional_requirements}
                    onChange={handleChange}
                    rows={4}
                    className="w-full p-3 rounded-lg bg-white/5 border border-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-all text-white"
                    placeholder="Any specific requirements or comments for your order"
                  ></textarea>
                </div>
                
                {/* Navigation buttons */}
                <div className="mt-10 flex justify-between">
                  <button
                    type="button"
                    onClick={goToPreviousStep}
                    className="cosmic-btn-secondary py-3 px-6 flex items-center"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back
                  </button>
                  
                  <button
                    type="button"
                    onClick={goToNextStep}
                    className="cosmic-btn py-3 px-8 flex items-center group"
                  >
                    Continue to Payment
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              
              {/* Step 3: Payment Information */}
              <div className={currentStep === 3 ? 'block' : 'hidden'}>
                <h2 className="text-xl font-semibold mb-6 text-purple-200">Payment Information</h2>
                
                {/* Payment Method Cards */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-300 mb-3">Select Payment Method *</label>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-2">
                    <PaymentMethodCard 
                      method="card"
                      label="Credit/Debit Card"
                      icon={CreditCard}
                      isSelected={formData.payment_method === 'card'}
                      onClick={() => handlePaymentMethodSelect('card')}
                    />
                    
                    <PaymentMethodCard 
                      method="cashapp"
                      label="Cash App"
                      icon={DollarSign}
                      isSelected={formData.payment_method === 'cashapp'}
                      onClick={() => handlePaymentMethodSelect('cashapp')}
                    />
                    
                    <PaymentMethodCard 
                      method="applepay"
                      label="Apple Pay"
                      icon={Apple}
                      isSelected={formData.payment_method === 'applepay'}
                      onClick={() => handlePaymentMethodSelect('applepay')}
                    />
                    
                    <div ref={cryptoRef}>
                      <PaymentMethodCard 
                        method="crypto"
                        label="Cryptocurrency"
                        icon={Bitcoin}
                        isSelected={formData.payment_method === 'crypto'}
                        onClick={() => handlePaymentMethodSelect('crypto')}
                      />
                      
                      {/* Crypto dropdown */}
                      {cryptoDropdownOpen && (
                        <div className="absolute z-50 mt-1 w-full md:w-auto md:min-w-[220px] rounded-lg bg-background-dark/95 border border-gray-700 shadow-xl animate-fadeIn">
                          <div className="p-2 text-center text-sm text-gray-300">Select Cryptocurrency</div>
                          <div className="border-t border-gray-700">
                            <button
                              type="button"
                              className={`
                                flex items-center w-full px-4 py-3 text-left hover:bg-white/10 transition-colors
                                ${formData.crypto_type === 'bitcoin' ? 'text-white bg-purple-500/20' : 'text-gray-300'}
                              `}
                              onClick={() => handleCryptoTypeSelect('bitcoin')}
                            >
                              <Bitcoin size={18} className={`mr-2 ${formData.crypto_type === 'bitcoin' ? 'text-orange-400' : 'text-gray-400'}`} />
                              Bitcoin (BTC)
                            </button>
                            <button
                              type="button"
                              className={`
                                flex items-center w-full px-4 py-3 text-left hover:bg-white/10 transition-colors
                                ${formData.crypto_type === 'solana' ? 'text-white bg-purple-500/20' : 'text-gray-300'}
                              `}
                              onClick={() => handleCryptoTypeSelect('solana')}
                            >
                              <svg className={`w-4 h-4 mr-2 ${formData.crypto_type === 'solana' ? 'text-purple-400' : 'text-gray-400'}`} viewBox="0 0 397 311" fill="currentColor">
                                <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h320.5c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zm0-237.9c2.4-2.4 5.7-3.8 9.2-3.8h320.5c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 0zm0 119c2.4-2.4 5.7-3.8 9.2-3.8h320.5c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"/>
                              </svg>
                              Solana (SOL)
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Selected payment method info */}
                  <div className="px-3 py-2 text-sm text-gray-300 mt-2">
                    {formData.payment_method === 'card' && (
                      <div className="flex items-center">
                        <CreditCard size={16} className="text-purple-400 mr-2" />
                        <span>Your card details will be securely processed</span>
                      </div>
                    )}
                    
                    {formData.payment_method === 'crypto' && (
                      <div className="flex items-center">
                        <Bitcoin size={16} className="text-purple-400 mr-2" />
                        <span>
                          {formData.crypto_type ? 
                            `Pay with ${formData.crypto_type === 'bitcoin' ? 'Bitcoin' : 'Solana'}` : 
                            'Please select a cryptocurrency above'}
                        </span>
                      </div>
                    )}
                    
                    {formData.payment_method === 'cashapp' && (
                      <div className="flex items-center">
                        <DollarSign size={16} className="text-purple-400 mr-2" />
                        <span>You'll complete payment through Cash App</span>
                      </div>
                    )}
                    
                    {formData.payment_method === 'applepay' && (
                      <div className="flex items-center">
                        <Apple size={16} className="text-purple-400 mr-2" />
                        <span>Complete checkout with Apple Pay</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Error for crypto type */}
                  {formData.payment_method === 'crypto' && errors.crypto_type && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.crypto_type}</p>
                  )}
                </div>
                
                {/* Terms and Conditions */}
                <div className="mb-6 transform transition-all duration-500" style={{transitionDelay: '100ms'}}>
                  <div className="flex items-start">
                    <div className="flex items-center h-6">
                      <input
                        type="checkbox"
                        id="agree_terms"
                        name="agree_terms"
                        checked={formData.agree_terms}
                        onChange={(e) => setFormData(prev => ({ ...prev, agree_terms: e.target.checked }))}
                        className="h-5 w-5 rounded border-gray-700 text-purple-600 focus:ring-purple-500/20 bg-white/5"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="agree_terms" className="text-gray-300 cursor-pointer">
                        I agree to the <a href="#" className="text-purple-400 hover:text-purple-300 underline">Terms of Service</a> and <a href="#" className="text-purple-400 hover:text-purple-300 underline">Privacy Policy</a>
                      </label>
                      {errors.agree_terms && (
                        <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.agree_terms}</p>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Navigation and Submit Buttons */}
                <div className="mt-10 flex justify-between">
                  <button
                    type="button"
                    onClick={goToPreviousStep}
                    className="cosmic-btn-secondary py-3 px-6 flex items-center"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back
                  </button>
                  
                  <button
                    ref={buttonRef}
                    type="submit"
                    disabled={isSubmitting}
                    className="cosmic-btn cosmic-glow py-4 px-8 flex items-center justify-center transform transition-all duration-300 hover:scale-105"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Complete Your Purchase
                        <Rocket className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        
        {/* Order summary */}
        <div className="lg:col-span-1">
          {serviceData ? (
            <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/20 sticky top-8">
              <div className="p-6 border-b border-gray-800">
                <h2 className="text-xl font-semibold mb-4 cosmic-gradient-text">Order Summary</h2>
                
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Service:</span>
                    <span className="font-medium text-white">{serviceData.service_type}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Plan:</span>
                    <span className="font-medium text-white">{serviceData.selected_plan}</span>
                  </div>
                </div>
                
                <div className="mb-6 pt-4 border-t border-gray-800">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Subtotal:</span>
                    <span className="font-medium text-white">{serviceData.price}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Taxes:</span>
                    <span className="font-medium text-white">Included</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-800 mt-2">
                    <span>Total:</span>
                    <span className="text-purple-300">{serviceData.price}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-medium mb-3 text-white">Security & Privacy</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center">
                    <ShieldCheck size={16} className="mr-2 text-green-400" />
                    <span>SSL Secure Checkout</span>
                  </div>
                  <div className="flex items-center">
                    <Lock size={16} className="mr-2 text-green-400" />
                    <span>Encrypted Payment Processing</span>
                  </div>
                  <div className="flex items-center">
                    <Check size={16} className="mr-2 text-green-400" />
                    <span>100% Money-Back Guarantee</span>
                  </div>
                </div>
                
                {/* Order steps visualization */}
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <h3 className="font-medium mb-3 text-white">After Your Order</h3>
                  <ol className="space-y-3">
                    <li className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-purple-500/20 text-xs font-semibold text-purple-400 mr-3 mt-0.5">1</div>
                      <span className="text-gray-300 text-sm">Receive instant confirmation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-purple-500/20 text-xs font-semibold text-purple-400 mr-3 mt-0.5">2</div>
                      <span className="text-gray-300 text-sm">Get contacted by our team within 5 minutes</span>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-purple-500/20 text-xs font-semibold text-purple-400 mr-3 mt-0.5">3</div>
                      <span className="text-gray-300 text-sm">Solution implemented in under 4 hours</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-md rounded-xl border border-purple-500/20 p-8 text-center">
              <p className="text-gray-300">Loading order details...</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Add some CSS for micro-animations */}
      <style jsx global>{`
        .input-focused {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px -2px rgba(147, 51, 234, 0.2);
        }
        
        .label-focused {
          color: #c084fc;
          transform: translateY(-2px);
        }
        
        .input-changed {
          animation: inputPulse 0.5s ease-out;
        }
        
        @keyframes inputPulse {
          0%, 100% { background-color: rgba(255, 255, 255, 0.05); }
          50% { background-color: rgba(147, 51, 234, 0.1); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 2s infinite linear;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .card-shine {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.05) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: translateY(100%) translateX(-100%) rotate(45deg);
          animation: card-shine 6s ease-in-out infinite;
        }
        
        @keyframes card-shine {
          0% { transform: translateY(100%) translateX(-100%) rotate(45deg); }
          20%, 100% { transform: translateY(-100%) translateX(100%) rotate(45deg); }
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
        }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeUp {
          animation: fadeUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CheckoutPage;