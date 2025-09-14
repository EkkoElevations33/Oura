import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowRight, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';
import { sendToWebhook, logWebhookSuccess } from '../utils/webhookService';
import Modal from './Modal';

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  buttonText?: string;
  successMessage?: string;
  formType: 'trial' | 'contact' | 'discount';
}

const FormModal: React.FC<FormModalProps> = ({
  isOpen,
  onClose,
  title,
  buttonText = "Submit",
  successMessage = "Thank you for your submission!",
  formType
}) => {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    selectedService: 'Website creation',
    problemsToSolve: '',
    additionalInfo: '',
    consent: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<number | null>(null);
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  
  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    // Allow either fullName or first/last name fields
    if (formState.fullName && !formState.fullName.trim()) {
      errors.fullName = "Full name is required";
    } else if (!formState.fullName && (!formState.firstName?.trim() || !formState.lastName?.trim())) {
      if (!formState.firstName?.trim()) errors.firstName = "First name is required";
      if (!formState.lastName?.trim()) errors.lastName = "Last name is required";
    }
    
    if (!formState.email.trim()) errors.email = "Email is required";
    
    // Basic email validation
    if (formState.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!formState.phone.trim()) {
      errors.phone = "Phone number is required";
    }
    
    if (!formState.company.trim()) errors.company = "Company name is required";
    
    // Make problemsToSolve optional
    if (formState.problemsToSolve !== undefined && formState.problemsToSolve.trim() === "" && formType === 'trial') {
      errors.problemsToSolve = "Please describe the problems you're looking to solve";
    }
    
    if (!formState.consent) errors.consent = "You must agree to the terms";
    
    return errors;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    
    // Clear validation error when field is changed
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // Webhook URL for Make.com
  const WEBHOOK_URL = "https://hook.us2.make.com/7niqhapr53uhc0ajrrzi66x3rme5q18r";
  
  // Sanitize form data
  const sanitizeFormData = (data: typeof formState) => {
    const sanitized: Record<string, any> = {};
    
    // Loop through all form fields and trim string values
    Object.entries(data).forEach(([key, value]) => {
      if (typeof value === 'string') {
        sanitized[key] = value.trim();
      } else {
        sanitized[key] = value;
      }
    });
    
    return sanitized;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    
    // Validate the form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Apply glitch effect to button
    if (submitButtonRef.current) {
      const timeoutId = applyGlitchEffect(submitButtonRef.current);
      if (timeoutId) {
        timeoutRef.current = timeoutId;
      }
    }
    
    try {
      // Sanitize the data
      const sanitizedData = sanitizeFormData(formState);
      
      // Prepare the data to send to webhook
      const payload = {
        ...sanitizedData,
        formType,
        submittedAt: new Date().toISOString()
      };
      
      // Send data to the webhook - primary submission method
      await sendToWebhook(WEBHOOK_URL, payload);
      logWebhookSuccess(WEBHOOK_URL, payload);
      
      // Mark as submitted
      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        onClose();
        // Reset for next time the modal is opened
        setTimeout(() => {
          setIsSubmitted(false);
          setFormState({
            fullName: '',
            email: '',
            phone: '',
            company: '',
            message: '',
            selectedService: 'Website creation',
            problemsToSolve: '',
            additionalInfo: '',
            consent: false
          });
        }, 300);
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      if (error instanceof Error) {
        setSubmitError(error.message || 'There was an error submitting your information. Please try again later.');
      } else {
        setSubmitError('There was an error submitting your information. Please try again later.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const renderFormContent = () => {
    if (isSubmitted) {
      return (
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4">{successMessage}</h3>
          <p className="text-gray-300 mb-6">
            {formType === 'trial' && "Your journey has begun! Check your email for access details."}
            {formType === 'contact' && "Thank you for your message. Our team will get back to you soon."}
            {formType === 'discount' && "Your special discount has been activated! Check your email for details."}
          </p>
        </div>
      );
    }
    
    return (
      <form onSubmit={handleSubmit}>
        {submitError && (
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start">
            <AlertCircle className="w-5 h-5 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
            <p className="text-red-300 text-sm">{submitError}</p>
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">First Name*</label>
            <input
              type="text"
              name="firstName"
              value={formState.firstName || ''}
              onChange={handleChange}
              className={`w-full p-3 rounded-lg bg-white/5 border ${
                validationErrors.firstName ? 'border-red-500' : 'border-gray-700'
              } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
            />
            {validationErrors.firstName && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.firstName}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Last Name*</label>
            <input
              type="text"
              name="lastName"
              value={formState.lastName || ''}
              onChange={handleChange}
              className={`w-full p-3 rounded-lg bg-white/5 border ${
                validationErrors.lastName ? 'border-red-500' : 'border-gray-700'
              } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
            />
            {validationErrors.lastName && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.lastName}</p>
            )}
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">Email*</label>
          <input
            type="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/5 border ${
              validationErrors.email ? 'border-red-500' : 'border-gray-700'
            } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
          />
          {validationErrors.email && (
            <p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number*</label>
          <input
            type="tel"
            name="phone"
            value={formState.phone}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/5 border ${
              validationErrors.phone ? 'border-red-500' : 'border-gray-700'
            } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
          />
          {validationErrors.phone && (
            <p className="text-red-500 text-xs mt-1">{validationErrors.phone}</p>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">Company*</label>
          <input
            type="text"
            name="company"
            value={formState.company}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/5 border ${
              validationErrors.company ? 'border-red-500' : 'border-gray-700'
            } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
          />
          {validationErrors.company && (
            <p className="text-red-500 text-xs mt-1">{validationErrors.company}</p>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">Selected Service*</label>
          <select
            name="selectedService"
            value={formState.selectedService}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/5 border border-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white"
          >
            <option value="Website creation">Website creation</option>
            <option value="A.I Receptionist">A.I Receptionist</option>
            <option value="A.I Chatbot services">A.I Chatbot services</option>
          </select>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">What problems are you looking to solve?*</label>
          <textarea
            name="problemsToSolve"
            value={formState.problemsToSolve}
            onChange={handleChange}
            rows={3}
            className={`w-full p-3 rounded-lg bg-white/5 border ${
              validationErrors.problemsToSolve ? 'border-red-500' : 'border-gray-700'
            } focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
          ></textarea>
          {validationErrors.problemsToSolve && (
            <p className="text-red-500 text-xs mt-1">{validationErrors.problemsToSolve}</p>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">Additional Information</label>
          <textarea
            name="additionalInfo"
            value={formState.additionalInfo}
            onChange={handleChange}
            rows={3}
            className="w-full p-3 rounded-lg bg-white/5 border border-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-500/20 transition-colors text-white"
          ></textarea>
        </div>
        
        <div className="mb-8">
          <label className="flex items-start">
            <input
              type="checkbox"
              name="consent"
              checked={formState.consent}
              onChange={handleChange}
              className="mt-1 rounded bg-white/5 border-gray-700 text-purple-500 focus:ring-purple-500/20"
            />
            <span className="ml-2 text-sm text-gray-300">
              I agree to receive communications from Stellar AI. View our{" "}
              <a href="#" className="text-purple-400 hover:text-purple-300 underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {validationErrors.consent && (
            <p className="text-red-500 text-xs mt-1">{validationErrors.consent}</p>
          )}
        </div>
        
        <button
          ref={submitButtonRef}
          type="submit"
          disabled={isSubmitting}
          className="w-full p-4 rounded-lg text-white font-medium transition-all cosmic-btn cosmic-glow flex items-center justify-center"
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
            <span>
              {buttonText}
              <ArrowRight size={16} className="ml-2" />
            </span>
          )}
        </button>
        
        <p className="text-center text-xs text-gray-400 mt-4">
          Your information is secure and will never be shared with third parties.
        </p>
      </form>
    );
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={isSubmitted ? 'sm' : 'md'}
    >
      {renderFormContent()}
    </Modal>
  );
};

export default FormModal;