import React, { useState, useRef } from 'react';
import { ArrowRight, Check, AlertCircle, ChevronDown, Info } from 'lucide-react';
import { sendNeuralWebhook, submitNeuralForm, sendNeuralAdvantageToMakeCom, formatPhoneWithCountryCode } from '../utils/neuralWebhookService';
import { useModal } from '../context/ModalContext';

interface FormField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  required: boolean;
  options?: Array<{
    value: string;
    label: string;
    description?: string;
  }>;
}

interface NeuralAdvantageFormProps {
  onSubmit?: (data: Record<string, string>) => void;
  onSuccess?: (data: Record<string, string>) => void;
  trackingSource?: string;
  onError?: (message: string) => void;
  formId?: string;
  formName?: string;
  className?: string;
  fields?: FormField[];
}

/**
 * Neural Advantage Form Component with built-in webhook integration
 */
const NeuralAdvantageForm: React.FC<NeuralAdvantageFormProps> = ({
  onSubmit,
  onSuccess,
  trackingSource = 'default',
  onError,
  formId = 'neural-advantage-form',
  formName = 'Neural Advantage Exploration',
  className = '',
  fields = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      placeholder: 'Your full name',
      required: true
    },
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      placeholder: 'Your first name',
      required: true
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      placeholder: 'Your full name',
      required: true
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'your.email@example.com',
      required: true
    },
    {
      name: 'phoneNumber',
      label: 'Phone Number',
      type: 'tel',
      placeholder: '(123) 456-7890',
      required: false
    },
    {
      name: 'serviceType',
      label: 'Service Type',
      type: 'text',
      placeholder: 'Type of service needed',
      required: true
    }
  ]
}) => {
  const { openTrialModal } = useModal();
  
  // Form state
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    // Initialize form data with empty values for all fields
    return {
      serviceType: '',
      formSource: trackingSource,
      ...fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
    };
  });
  
  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Refs
  const formRef = useRef<HTMLFormElement>(null);
  
  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error message when field is changed
    if (errorMessage) {
      setErrorMessage('');
      setSubmitStatus('idle');
    }
  };
  
  // Handle select change
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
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
    for (const field of fields) {
      if (field.required && !formData[field.name]?.trim()) {
        setErrorMessage(`${field.label} is required`);
        return false;
      }
    }
    
    // Email validation if email field exists and has a value
    if (formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setErrorMessage('Please enter a valid email address');
        return false;
      }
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
      console.log('🎯 Neural Advantage form submission started');
      
      // Prepare webhook payload
      const submissionData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email || '',
        phoneNumber: formData.phoneNumber || formData.phone || '',
        serviceType: formData.serviceType || '',
        additionalNotes: formData.additionalNotes || formData.message || '',
        formId,
        formName,
        section: 'Neural Advantage Form'
      };
      
      // Send to Make.com webhook with specific payload structure
      console.log('📡 Sending to Make.com webhook...');
      const makeComResult = await sendNeuralAdvantageToMakeCom(submissionData);
      
      if (!makeComResult.success) {
        console.warn('⚠️ Make.com webhook failed but continuing with form submission:', makeComResult.message);
        // Don't block form submission if webhook fails
      } else {
        console.log('✅ Make.com webhook submission successful');
      }
      
      // Send form data to webhook
      console.log('📡 Sending to neural webhook...');
      const webhookResult = await submitNeuralForm({
        firstName: submissionData.firstName,
        lastName: submissionData.lastName,
        email: submissionData.email,
        phoneNumber: submissionData.phoneNumber,
        serviceType: submissionData.serviceType,
        additionalNotes: submissionData.additionalNotes,
        trackingSource: trackingSource,
        section: submissionData.section,
        formId: submissionData.formId,
        formName: submissionData.formName
      });
      
      if (!webhookResult.success) {
        console.warn('Neural webhook warning:', webhookResult.message);
        // Continue with form submission regardless
      }
      
      // Call onSubmit callback if provided
      if (typeof onSubmit === 'function') {
        console.log('📞 Calling onSubmit callback');
        onSubmit({...formData, ...submissionData});
      }
      
      // Show success state
      console.log('🎉 Form submission completed successfully');
      setSubmitStatus('success');
      
      // Store user data in localStorage for future use
      localStorage.setItem('user_firstName', formData.firstName || '');
      localStorage.setItem('user_lastName', formData.lastName || '');
      localStorage.setItem('user_email', formData.email || '');
      localStorage.setItem('user_phoneNumber', formData.phoneNumber || formData.phone || '');
      
      // Call onSuccess callback if provided
      if (typeof onSuccess === 'function') {
        console.log('📞 Calling onSuccess callback');
        onSuccess({...formData, ...submissionData});
      } else {
        // Default success handler if no custom handler provided
        console.log('📞 Using default success handler');
        handleDefaultSuccess({...formData, ...submissionData});
      }
      
      // Reset form after delay
      setTimeout(() => {
        setFormData(fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {}));
      }, 2000);
    } catch (error) {
      console.error('💥 Form submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'An unexpected error occurred');
      setSubmitStatus('error');
      
      // Call onError callback if provided
      if (typeof onError === 'function') {
        console.log('📞 Calling onError callback');
        onError(error instanceof Error ? error.message : 'An unexpected error occurred');
      }
    } finally {
      console.log('🏁 Form submission process completed');
      setIsSubmitting(false);
    }
  };

  // Default success handler used when no custom handler is provided
  const handleDefaultSuccess = (data: Record<string, string>) => {
    console.log('🎯 Default success handler called with data:', {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      serviceType: data.serviceType
    });
    
    // Navigate to trial modal after a brief delay
    setTimeout(() => {
      // Find closest modal container and close it
      const modalContainer = formRef.current?.closest('[role="dialog"]');
      if (modalContainer && typeof (modalContainer as any).close === 'function') {
        console.log('🔒 Closing current modal');
        (modalContainer as any).close();
      }
      
      // Open the trial modal after this modal closes
      setTimeout(() => {
        console.log('🚀 Opening trial modal after successful form submission');
        openTrialModal();
      }, 300);
    }, 1500);
  };
    
  return (
    <div className={`neural-advantage-form ${className}`} data-testid="neural-advantage-form">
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
          {/* Generate form fields */}
          {fields.map((field, index) => (
            <div key={field.name} className={field.type === 'textarea' || field.type === 'select' ? 'md:col-span-2' : ''}>
              <label 
                className="block text-sm font-medium text-purple-200 mb-2 font-space" 
                htmlFor={field.name}
              >
                {field.label} {field.required && <span className="text-purple-400">*</span>}
              </label>

              {field.type === 'select' ? (
                <div className="relative">
                  <select
                    id={field.name}
                    aria-label={field.label}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleSelectChange}
                    className="w-full py-4 px-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white appearance-none cursor-pointer backdrop-blur-sm hover:bg-white/15 shadow-lg"
                    required={field.required}
                  >
                    <option value="" disabled>{field.placeholder}</option>
                    {field.options?.map(option => (
                      <option 
                        key={option.value} 
                        value={option.value}
                        className="py-2 bg-background-dark text-white"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-purple-400">
                    <ChevronDown size={20} />
                  </div>
                </div>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleChange as any}
                  className="w-full p-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg resize-none"
                  placeholder={field.placeholder}
                  rows={4}
                />
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-white backdrop-blur-sm hover:bg-white/15 shadow-lg"
                  placeholder={field.placeholder}
                  required={field.required}
                />
              )}
            </div>
          ))}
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
              <span className="font-space tracking-wide">Get Your Neural Advantage</span>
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
      
      {/* Hidden tracking information */}
      <input type="hidden" name="formSource" value={trackingSource} />
    </div>
  );
};

export default NeuralAdvantageForm;