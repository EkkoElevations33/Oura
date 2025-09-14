import React, { useState, useRef, useEffect } from 'react';
import { Mail, ArrowRight, Check, AlertCircle, X } from 'lucide-react';
import { sendToWebhook } from '../utils/webhookService';

interface VIPNewsletterSignupProps {
  onClose?: () => void;
  isFloating?: boolean;
  className?: string;
}

const VIPNewsletterSignup: React.FC<VIPNewsletterSignupProps> = ({
  onClose,
  isFloating = false,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const successTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Focus input on mount if floating
  useEffect(() => {
    if (isFloating && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isFloating]);
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);
  
  // Auto-dismiss success message after 5 seconds
  useEffect(() => {
    if (submitStatus === 'success') {
      successTimeoutRef.current = setTimeout(() => {
        setSubmitStatus('idle');
        if (onClose) {
          onClose();
        }
      }, 5000);
    }
    
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, [submitStatus, onClose]);
  
  const validateEmail = (email: string): boolean => {
    if (!email || email.trim() === '') {
      setErrorMessage('Please enter your email address');
      return false;
    }
    
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = re.test(email);
    
    if (!isValid) {
      setErrorMessage('Please enter a valid email address');
    }
    
    return isValid;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submit triggered with email:', email);
    
    // Reset states
    setSubmitStatus('idle');
    setErrorMessage('');
    
    // Validate email
    if (!validateEmail(email)) {
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Prepare payload for make.com webhook
      const payload = {
        email,
        formName: 'Get Early Access to New Features',
        source: 'early_access_signup',
        timestamp: new Date().toISOString()
      };
      
      console.log('Sending to webhook:', payload);
      
      // Send to make.com webhook
      const WEBHOOK_URL = "https://hook.us2.make.com/om58t37pnhdignm5mo44x1lcfstz4ck1";
      const response = await sendToWebhook(WEBHOOK_URL, payload);
      
      console.log('Webhook response:', response);
      
      // Success!
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setEmail('');
      }, 500);
    } catch (err) {
      console.error('Newsletter signup error:', err);
      setSubmitStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div 
      className={`bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 md:p-8 ${isFloating ? 'relative' : ''} ${className}`}
      role="region" 
      aria-label="Newsletter signup"
    >
      {/* Close button for floating variant */}
      {isFloating && onClose && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close newsletter signup"
        >
          <X size={20} />
        </button>
      )}
      
      {/* Status messages */}
      {submitStatus === 'success' && (
        <div className="flex items-start p-4 mb-6 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 animate-fadeIn">
          <Check className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
          <p>Thank you for subscribing to our updates!</p>
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="flex items-start p-4 mb-6 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 animate-fadeIn">
          <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
          <p id="newsletter-error" role="alert">{errorMessage}</p>
        </div>
      )}
      
      {submitStatus !== 'success' && (
        <>
          <h3 className="text-2xl font-bold mb-3 font-space text-white">
            Sign up for Early Access 🚀
          </h3>
          
          <p className="text-gray-200 mb-6">
            Enter your email to unlock exclusive weekly features before anyone else. 
            After subscribing, you'll receive instant access to our latest innovations and 
            be first to know about upcoming releases.
          </p>
          
          <form 
            ref={formRef}
            onSubmit={handleSubmit} 
            className="space-y-4"
            noValidate
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              
              <input
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitStatus === 'error') {
                    setSubmitStatus('idle');
                    setErrorMessage('');
                  }
                }}
                className={`w-full pl-10 pr-4 py-3 h-[48px] rounded-lg focus:outline-none focus:ring-2
                  bg-white/10 border border-purple-500/30 text-white placeholder-gray-400 
                  focus:border-purple-500 focus:ring-purple-500/20 transition-all
                  ${submitStatus === 'error' ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                placeholder="Your email address"
                aria-label="Email address"
                aria-invalid={submitStatus === 'error'}
                aria-describedby={submitStatus === 'error' ? "newsletter-error" : undefined}
                required
              />
            </div>
            
            <button
              ref={buttonRef}
              type="submit"
              disabled={isSubmitting || !email.trim()}
              className="w-full h-[48px] py-3 rounded-lg font-medium flex items-center justify-center 
                transition-all duration-300 group bg-gradient-to-r from-purple-600 to-indigo-600
                hover:shadow-lg hover:shadow-purple-600/20 hover:translate-y-[-2px]
                disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:transform-none
                active:transform active:scale-[0.98] text-white"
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
                  <span>Get Updates</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            
            <p className="text-xs text-gray-400 text-center mt-4">
              By subscribing you agree to our <a href="#" className="text-purple-400 hover:text-purple-300 underline">Privacy Policy</a>. 
              You can unsubscribe at any time.
            </p>
          </form>
        </>
      )}
    </div>
  );
};

export default VIPNewsletterSignup;