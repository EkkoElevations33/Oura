import React, { useState, useRef } from 'react';
import { X, ArrowRight, Check, AlertCircle } from 'lucide-react';
import { submitEnhancedServiceForm } from '../utils/enhancedServicesWebhook';
import { submitNeuralAdvantageForm } from '../utils/webhookService';

interface EnhancedServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType: string;
}

const EnhancedServicesModal: React.FC<EnhancedServicesModalProps> = ({ 
  isOpen, 
  onClose,
  serviceType 
}) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    additionalNotes: ''
  });

  // Form submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Refs
  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Close on escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Focus first input
      setTimeout(() => nameInputRef.current?.focus(), 50);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // Handle clicks outside to close
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node) && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Form validation
  const validateForm = (): boolean => {
    // Reset error state
    setErrorMessage('');
    
    // Check required fields
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name');
      return false;
    }
    
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return false;
    }
    
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number');
      return false;
    }
    
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Step 1: Validate form before any webhook calls
    console.log('📝 Form submission started - validating fields...');
    // Validate form
    if (!validateForm()) {
      console.log('❌ Form validation failed - webhook will NOT be triggered');
      setSubmitStatus('error');
      return;
    }
    
    console.log('✅ Form validation passed - proceeding with submission...');
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      // Step 2: Only after successful validation, prepare webhook data
      console.log('📡 Preparing webhook data after successful validation...');
      
      const webhookData = {
        ...formData,
        serviceType
      };

      // Step 3: Send to Make.com webhook (primary webhook)
      console.log('📡 Sending form data to Make.com webhook...');
      try {
        const WEBHOOK_URL = 'https://hook.us2.make.com/7a3tpkobab3x3rq4zn7l7pujpokyxf96';
        
        const makePayload = {
          full_name: formData.name,
          email_address: formData.email,
          phone_number: formData.phone,
          additional_requirements: formData.additionalNotes || '',
          service_type: serviceType,
          timestamp: new Date().toISOString(),
          form_source: 'enhance_core_service_modal',
          submission_id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
        
        console.log('📦 Make.com webhook payload:', makePayload);
        
        const makeResponse = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Source': 'enhanced-services-modal'
          },
          body: JSON.stringify(makePayload),
          signal: AbortSignal.timeout(10000) // 10 second timeout
        });
        
        console.log('📡 Make.com webhook response:', makeResponse.status);
        
        if (makeResponse.ok) {
          console.log('✅ Make.com webhook successful');
        } else {
          console.warn('⚠️ Make.com webhook non-OK response:', makeResponse.status);
        }
      } catch (webhookError) {
        console.error('🔥 Make.com webhook error (non-blocking):', webhookError);
        // Continue with form submission even if webhook fails
      }

      // Step 4: Send to Neural Advantage webhook (secondary webhook) 
      console.log('📡 Sending to secondary Neural Advantage webhook...');
      submitNeuralAdvantageForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        serviceType,
        additionalNotes: formData.additionalNotes,
        formType: "Enhanced Services Modal"
      }).catch(error => {
        console.error('Neural Advantage webhook error (non-blocking):', error);
        // We don't stop the form submission process due to this error
      });
    
      // Step 5: Send to enhanced services webhook (tertiary webhook)
      console.log('📡 Sending to enhanced services webhook...');
      const result = await submitEnhancedServiceForm(webhookData);
      
      if (result.success) {
        console.log('🎉 All webhooks completed successfully!');
        setSubmitStatus('success');
        
        // Step 6: Reset form and close modal after successful submission
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            additionalNotes: ''
          });
          
          // Close modal after showing success message
          setTimeout(() => {
            onClose();
            setSubmitStatus('idle');
          }, 2000);
        }, 1000);
      } else {
        console.log('❌ Enhanced services webhook failed:', result.message);
        setErrorMessage(result.message);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('💥 Critical form submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'An unexpected error occurred');
      setSubmitStatus('error');
    } finally {
      console.log('🏁 Form submission process completed');
      setIsSubmitting(false);
    }
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="bg-gradient-to-br from-background-dark/95 to-indigo-900/10 backdrop-blur-xl rounded-xl border border-indigo-500/30 p-6 w-full max-w-md relative animate-fadeIn"
      >
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>
        
        {/* Modal content */}
        <h2 className="text-2xl font-bold mb-1 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
          Get Started with {serviceType}
        </h2>
        <p className="text-gray-300 mb-6">
          Fill out the form below to enhance your core services
        </p>
        
        {/* Success message */}
        {submitStatus === 'success' && (
          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 mb-6 flex items-start">
            <Check className="text-green-400 mr-2 mt-1 flex-shrink-0" size={18} />
            <p className="text-green-300 text-sm">
              Thank you! Your request has been submitted successfully. We'll contact you shortly.
            </p>
          </div>
        )}
        
        {/* Error message */}
        {submitStatus === 'error' && (
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start">
            <AlertCircle className="text-red-400 mr-2 mt-1 flex-shrink-0" size={18} />
            <p className="text-red-300 text-sm">{errorMessage}</p>
          </div>
        )}
        
        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Name field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="name">
                Full Name <span className="text-blue-400">*</span>
              </label>
              <input
                ref={nameInputRef}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/5 border border-indigo-500/30 focus:border-indigo-400 focus:ring focus:ring-indigo-500/20 transition-colors text-white"
                placeholder="Your full name"
              />
            </div>
            
            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="email">
                Email Address <span className="text-blue-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/5 border border-indigo-500/30 focus:border-indigo-400 focus:ring focus:ring-indigo-500/20 transition-colors text-white"
                placeholder="your.email@example.com"
              />
            </div>
            
            {/* Phone field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="phone">
                Phone Number <span className="text-blue-400">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/5 border border-indigo-500/30 focus:border-indigo-400 focus:ring focus:ring-indigo-500/20 transition-colors text-white"
                placeholder="(123) 456-7890"
              />
            </div>
            
            {/* Additional Notes field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="additionalNotes">
                Additional Requirements
              </label>
              <textarea
                id="additionalNotes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 rounded-lg bg-white/5 border border-indigo-500/30 focus:border-indigo-400 focus:ring focus:ring-indigo-500/20 transition-colors text-white"
                placeholder="Tell us about your specific requirements"
              ></textarea>
            </div>
          </div>
          
          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-lg text-white font-semibold flex items-center justify-center transition-all shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/40"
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
                Submit Request
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </button>
          
          {/* Privacy note */}
          <p className="text-xs text-gray-400 mt-4 text-center">
            By submitting this form, you agree to our <a href="#privacy" className="text-blue-400 hover:underline">Privacy Policy</a> and <a href="#terms" className="text-blue-400 hover:underline">Terms of Service</a>.
          </p>
        </form>
      </div>
    </div>
  );
};

export default EnhancedServicesModal;