import React, { useState, useRef } from 'react';
import { Mail, Phone, Star, ArrowRight, Clock, X, Check } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { subscribeToNewsletter } from '../utils/newsletterService';

interface NewsletterSignupProps {
  variant?: 'dark' | 'light';
  headlineA?: string; // For A/B testing
  ctaTextA?: string;  // For A/B testing
  headlineB?: string; // For A/B testing
  ctaTextB?: string;  // For A/B testing
  testVariant?: 'A' | 'B';
  onSubmit?: (email: string, variant: 'A' | 'B') => Promise<void>;
  onClose?: () => void;
  isFloating?: boolean;
  className?: string;
}

const NewsletterSignup: React.FC<NewsletterSignupProps> = ({
  variant = 'dark',
  headlineA = "Get 10% Off Your First Purchase + Exclusive Member Benefits",
  ctaTextA = "Claim My 10% Discount",
  headlineB = "Join EkkoElevations Insiders Today",
  ctaTextB = "Join & Save 10% Today",
  testVariant = 'A',
  onSubmit,
  onClose,
  isFloating = false,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Focus input on mount if floating
  React.useEffect(() => {
    if (isFloating && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isFloating]);

  // Track impression for A/B test
  useEffect(() => {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as any).gtag('event', 'newsletter_impression', {
        'event_category': 'engagement',
        'event_label': `variant_${testVariant}`,
        'non_interaction': true
      });
    }
  }, [testVariant]);
  
  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset states
    setSubmitStatus('idle');
    setErrorMessage('');
    
    // Validate email
    if (!validateEmail(email)) {
      setSubmitStatus('error');
      setErrorMessage('Please enter a valid email address');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Log A/B test variant for analytics
      console.log(`Newsletter signup attempt - Variant ${testVariant}`);
      
      // Use the provided custom submission handler if available
      if (onSubmit) {
        await onSubmit(email, testVariant);
      } else {
        // Otherwise use our default newsletter service
        const result = await subscribeToNewsletter({ 
          email,
          source: `newsletter_variant_${testVariant}`,
          consent: true
        });
        
        if (!result.success) {
          throw new Error(result.message);
        }
      }
      
      // Success!
      setSubmitStatus('success');
      
      // Track conversion
      if (typeof window !== 'undefined' && 'gtag' in window) {
        (window as any).gtag('event', 'newsletter_signup', {
          'event_category': 'conversion',
          'event_label': `variant_${testVariant}`,
          'value': 1
        });
      }
      
      // Reset form after successful submission
      setTimeout(() => {
        setEmail('');
      }, 3000);
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      console.error('Newsletter signup error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Dynamic headline and CTA based on A/B test variant
  const headline = testVariant === 'A' ? headlineA : headlineB;
  const ctaText = testVariant === 'A' ? ctaTextA : ctaTextB;
  
  // Background classes based on variant
  const bgClasses = variant === 'dark' 
    ? 'bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl border border-purple-500/30' 
    : 'bg-white/95 backdrop-blur-xl border border-gray-200 text-gray-900';
    
  // Text classes based on variant
  const textClasses = variant === 'dark' ? 'text-white' : 'text-gray-900';
  const subtextClasses = variant === 'dark' ? 'text-gray-300' : 'text-gray-600';
  
  return (
    <div 
      className={`newsletter-component max-w-[600px] mx-auto rounded-xl ${bgClasses} p-6 md:p-8 ${isFloating ? 'relative' : ''} ${className}`}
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
        <div className="flex items-center p-4 mb-6 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 animate-fadeIn">
          <Check className="w-5 h-5 mr-2 flex-shrink-0" />
          <p>Thanks for signing up! Check your inbox for your discount code.</p>
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="flex items-center p-4 mb-6 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 animate-fadeIn">
          <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          <p id="newsletter-error" role="alert">{errorMessage}</p>
        </div>
      )}
    
      <h3 className={`text-2xl font-bold mb-3 font-space ${textClasses}`}>
        {headline}
      </h3>
      
      {/* Show value proposition bullets for variant B */}
      {testVariant === 'B' && (
        <ul className="mb-4 space-y-2">
          <li className="flex items-start">
            <Check className={`w-4 h-4 mr-2 mt-1 ${variant === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <span className={subtextClasses}>Exclusive member-only discounts</span>
          </li>
          <li className="flex items-start">
            <Check className={`w-4 h-4 mr-2 mt-1 ${variant === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <span className={subtextClasses}>Early access to new features</span>
          </li>
          <li className="flex items-start">
            <Check className={`w-4 h-4 mr-2 mt-1 ${variant === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <span className={subtextClasses}>Premium support priority</span>
          </li>
        </ul>
      )}
      
      {testVariant === 'A' && (
        <p className={`${subtextClasses} mb-6`}>
          Subscribe to receive product updates, special offers, and industry insights.
        </p>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Mail className={`h-5 w-5 ${variant === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
          </div>
          
          <input
            ref={inputRef}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 h-[48px] rounded-lg focus:outline-none focus:ring-2 ${
              variant === 'dark' 
                ? 'bg-white/10 border border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20' 
                : 'bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:ring-purple-500/40'
            } ${submitStatus === 'error' ? variant === 'dark' ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-red-500 focus:border-red-500 focus:ring-red-500/40' : ''}`}
            placeholder="Your email address"
            aria-label="Email address"
            aria-invalid={submitStatus === 'error'}
            aria-describedby={submitStatus === 'error' ? "newsletter-error" : undefined}
            required
          />
        </div>
        
        <button 
          type="submit"
          disabled={isSubmitting || submitStatus === 'success'}
          className={`w-full h-[48px] py-3 rounded-lg font-medium flex items-center justify-center transition-all duration-300 group ${
            variant === 'dark'
              ? 'cosmic-btn cosmic-glow'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          } ${isSubmitting ? 'opacity-70 cursor-wait' : submitStatus === 'success' ? 'bg-green-600 hover:bg-green-700' : ''}`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : submitStatus === 'success' ? (
            <>
              <Check className="mr-2 h-5 w-5" />
              <span>Successfully Subscribed</span>
            </>
          ) : (
            <>
              <span>{ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
        
        <p className={`text-xs ${variant === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-center mt-4`}>
          By subscribing you agree to our <a href="#" className={variant === 'dark' ? 'text-purple-400 hover:text-purple-300 underline' : 'text-purple-600 hover:text-purple-700 underline'}>Privacy Policy</a>. 
          You can unsubscribe at any time.
        </p>
      </form>
    </div>
  );
};

export default NewsletterSignup;