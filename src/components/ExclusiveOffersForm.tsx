import React, { useState, useRef, useEffect } from 'react';
import { Mail, ArrowRight, Check, AlertCircle, Star } from 'lucide-react';
import { sendToWebhook } from '../utils/webhookService';

interface ExclusiveOffersFormProps {
  className?: string;
  isSimpleVersion?: boolean;
}

const ExclusiveOffersForm: React.FC<ExclusiveOffersFormProps> = ({ 
  className = '',
  isSimpleVersion = false
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const successTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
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
      }, 5000);
    }
    
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, [submitStatus]);
  
  // Focus input field on component mount
  useEffect(() => {
    if (inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, []);
  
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
        formName: 'VIP Community Signup',
        source: 'vip_community_signup',
        timestamp: new Date().toISOString(),
        discount: "15%",
        expiresIn: "24 hours"
      };
      
      // Send to make.com webhook
      const WEBHOOK_URL = "https://hook.us2.make.com/om58t37pnhdignm5mo44x1lcfstz4ck1";
      await sendToWebhook(WEBHOOK_URL, payload);
      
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

  // If it's the simple version (below hero section)
  if (isSimpleVersion) {
    return (
      <div className={`bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 ${className}`}>
        {submitStatus === 'success' && (
          <div className="flex items-start p-4 mb-6 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 animate-fadeIn">
            <Check className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
            <p>Thank you! Your 15% discount code has been sent to your inbox.</p>
          </div>
        )}
        
        {submitStatus !== 'success' && (
          <>
            <div className="mb-4">
              <h3 className="text-xl font-bold mb-2 font-space text-white">Never Miss a Deal! 🎉</h3>
              <p className="text-gray-200 text-sm mb-3">
                Join our VIP list today and receive:
              </p>
              <ul className="text-gray-300 text-sm space-y-1 mb-4">
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mr-2 flex-shrink-0"></div>
                  <span>Instant 15% OFF discount code (24-hour validity)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mr-2 flex-shrink-0"></div>
                  <span>First access to sales</span>
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mr-2 flex-shrink-0"></div>
                  <span>Exclusive offers straight to your inbox</span>
                </li>
              </ul>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative w-full">
                  {submitStatus === 'error' && (
                    <div className="absolute -top-6 left-0 right-0 text-xs text-red-400">
                      {errorMessage}
                    </div>
                  )}
                  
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
                    className={`w-full p-3 rounded-lg focus:outline-none
                      bg-white/10 border border-purple-500/30 text-white placeholder-gray-400 
                      focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40
                      ${submitStatus === 'error' ? 'border-red-500' : ''}`}
                    placeholder="Your email address"
                    aria-label="Email address"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting || !email.trim()}
                  className="whitespace-nowrap px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg text-white font-medium transition-all hover:shadow-lg hover:shadow-purple-600/20 hover:translate-y-[-2px] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <span className="uppercase text-sm font-semibold">Claim My 15% Discount</span>
                  )}
                </button>
              </div>
              
              <p className="text-xs text-gray-400 text-center">
                By subscribing you agree to our <a href="#" className="text-purple-400 hover:text-purple-300 underline">Privacy Policy</a>.
              </p>
            </form>
          </>
        )}
      </div>
    );
  }
  
  return (
    <div className={`bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 md:p-8 ${className}`}>
      {/* Status messages */}
      {submitStatus === 'success' && (
        <div className="flex items-start p-4 mb-6 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 animate-fadeIn">
          <Check className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
          <p>Thank you for joining our VIP community! Your 15% discount code has been sent to your inbox. The code expires in 24 hours, so be sure to use it soon!</p>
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
          <div className="flex items-center justify-center mb-2">
            <div className="bg-yellow-400/20 px-3 py-1 rounded-full text-yellow-300 text-sm font-semibold inline-flex items-center">
              <Star className="w-4 h-4 mr-1 fill-yellow-300" />
              <span>LIMITED TIME OFFER</span>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-2 font-space text-white text-center">
            Join Our VIP Community & Get 15% OFF Today! 🌟
          </h3>
          
          <p className="text-gray-200 mb-4 text-center">
            Save 15% on your purchase when you join our exclusive community of <span className="text-white font-medium">250+ happy customers</span>
          </p>
          
          <div className="bg-white/5 rounded-lg p-4 border border-purple-500/20 mb-6">
            <h4 className="text-lg font-semibold mb-3 text-white">Here's what you'll get instantly:</h4>
            <ul className="space-y-2">
              <li className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5 mr-2">
                  <Check className="w-3 h-3 text-green-400" />
                </div>
                <span className="text-gray-300">Your personal 15% OFF discount code (valid for 24 hours)</span>
              </li>
              <li className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5 mr-2">
                  <Check className="w-3 h-3 text-green-400" />
                </div>
                <span className="text-gray-300">Early access to new products and sales</span>
              </li>
              <li className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5 mr-2">
                  <Check className="w-3 h-3 text-green-400" />
                </div>
                <span className="text-gray-300">Exclusive VIP-only offers and updates</span>
              </li>
              <li className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5 mr-2">
                  <Check className="w-3 h-3 text-green-400" />
                </div>
                <span className="text-gray-300">Special member-only benefits</span>
              </li>
            </ul>
          </div>
          
          <div className="text-center mb-4">
            <ArrowRight className="w-6 h-6 text-purple-400 mx-auto" />
            <p className="text-white font-semibold mt-1">Enter your email below to unlock your instant 15% discount</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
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
              className="w-full h-[48px] py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg text-white font-medium transition-all hover:shadow-lg hover:shadow-purple-600/20 hover:translate-y-[-2px] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center uppercase tracking-wider text-base font-semibold"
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
                <span>Get My 15% Off</span>
              )}
            </button>
            
            <p className="text-xs text-gray-400 text-center mt-4">
              Your unique discount code will be sent immediately to your inbox. Code expires 24 hours after claiming. 
              By joining, you'll be first to know about our latest deals and exclusive offers.
            </p>
          </form>
        </>
      )}
    </div>
  );
};

export default ExclusiveOffersForm;