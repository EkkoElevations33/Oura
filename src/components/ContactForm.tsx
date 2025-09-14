import React, { useState, useRef, useEffect } from 'react';
import { X, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { sendToWebhook } from '../utils/webhookService';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ isOpen, onClose }) => {
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });
  
  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  
  // Refs
  const formRef = useRef<HTMLDivElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const initialFocusRef = useRef<HTMLInputElement>(null);
  
  // Focus first field when modal opens
  useEffect(() => {
    if (isOpen && initialFocusRef.current) {
      setTimeout(() => {
        initialFocusRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        formRef.current && 
        !formRef.current.contains(event.target as Node) && 
        isOpen
      ) {
        onClose();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your name';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Apply glitch effect to submit button
    if (submitButtonRef.current) {
      applyGlitchEffect(submitButtonRef.current);
    }
    
    try {
      // Prepare data for make.com webhook
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        message: formData.message,
        source: 'contact_form',
        timestamp: new Date().toISOString()
      };
      
      // Send to make.com webhook
      const WEBHOOK_URL = "https://hook.us2.make.com/7niqhapr53uhc0ajrrzi66x3rme5q18r";
      await sendToWebhook(WEBHOOK_URL, payload);
      
      // Show success state
      setIsSuccess(true);
      
      // Reset form after delay
      setTimeout(() => {
        onClose();
        
        // Reset form state after modal closes
        setTimeout(() => {
          setFormData({
            fullName: '',
            email: '',
            message: ''
          });
          setIsSuccess(false);
        }, 300);
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmissionError(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Don't render anything if the modal is closed
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: isOpen ? 1 : 0 }}
        onClick={onClose}
      />
      
      {/* Form Container */}
      <div 
        ref={formRef}
        className="relative w-full max-w-md transform transition-all duration-300 ease-out"
        style={{ 
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(10px)'
        }}
      >
        {/* Form Card */}
        <div className="bg-gradient-to-br from-background-dark/95 to-background-dark/90 backdrop-blur-md rounded-xl border border-purple-500/30 shadow-2xl overflow-hidden">
          {/* Cosmic Ray Effect */}
          <div className="absolute inset-0 cosmic-rays opacity-20"></div>
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors z-10 rounded-full hover:bg-white/10"
            aria-label="Close contact form"
          >
            <X size={20} />
          </button>

          {/* Form Header */}
          <div className="p-6 border-b border-purple-500/20 relative z-10">
            <h2 className="text-2xl font-bold cosmic-gradient-text">
              Contact Us
            </h2>
            <p className="text-gray-300 mt-1">
              Let's start a cosmic conversation
            </p>
          </div>

          {/* Form Content */}
          {isSuccess ? (
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-500/20 rounded-full flex items-center justify-center">
                <CheckCircle size={32} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Message Sent Successfully!</h3>
              <p className="text-gray-300 mb-2">
                Thank you for reaching out to us. Your cosmic message has been received.
              </p>
              <p className="text-gray-300">
                Our team will respond to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6">
              {submissionError && (
                <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start">
                  <AlertCircle size={16} className="text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-red-300 text-sm">{submissionError}</p>
                </div>
              )}

              <div className="space-y-4">
                {/* Full Name Field */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-1">
                    Full Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    ref={initialFocusRef}
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg bg-white/5 border ${
                      errors.fullName ? 'border-red-500' : 'border-purple-500/30'
                    } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                    placeholder="Your name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-red-400 text-xs">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                    Email Address <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg bg-white/5 border ${
                      errors.email ? 'border-red-500' : 'border-purple-500/30'
                    } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                    placeholder="Your email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-red-400 text-xs">{errors.email}</p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                    Message <span className="text-purple-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full p-3 rounded-lg bg-white/5 border ${
                      errors.message ? 'border-red-500' : 'border-purple-500/30'
                    } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white resize-none`}
                    placeholder="Your message"
                  />
                  {errors.message && (
                    <p className="mt-1 text-red-400 text-xs">{errors.message}</p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                ref={submitButtonRef}
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 cosmic-btn cosmic-glow py-3 px-5 rounded-lg text-white font-medium flex items-center justify-center transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactForm;