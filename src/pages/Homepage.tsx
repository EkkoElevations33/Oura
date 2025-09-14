import React, { useEffect, useState, useRef, useCallback } from 'react';
import ModernHero from '../components/ModernHero';
import Services from '../components/Services';
import CompetitiveComparison from '../components/CompetitiveComparison';
import SecurityFooter from '../components/SecurityFooter';
import { CheckCircle, Shield, Clock, UsersIcon, Zap, Award, Users, Target, CloudLightning, MessageSquare, Rocket, Star, AlertTriangle, ChevronDown, BarChart, BarChart3, DollarSign, Share2, Code, Edit, Brain, Database, Cpu, CloudLightning as Lightning, LineChart, Check, Phone, TrendingUp } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import ServiceFeaturesList from '../components/ServiceFeaturesList';
import ExclusiveOffersForm from '../components/ExclusiveOffersForm';
import NeuroAISalesNarrative from '../components/NeuroAISalesNarrative';
import BusinessMetricsGrid from '../components/BusinessMetricsGrid';
import NeuralAdvantageButton from '../components/NeuralAdvantageButton';
import LeadershipValidation from '../components/LeadershipValidation';
import EnhancedHeadline from '../components/EnhancedHeadline';

// VIP Discount Form Component with proper webhook integration
const VIPDiscountForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };
  
  // Handle form submission with proper webhook integration
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset states
    setSubmitStatus('idle');
    setErrorMessage('');
    
    // Step 1: Validate email first
    if (!email.trim()) {
      setErrorMessage('Please enter your email address');
      setSubmitStatus('error');
      return;
    }
    
    if (!validateEmail(email)) {
      setErrorMessage('Please enter a valid email address');
      setSubmitStatus('error');
      return;
    }
    
    // Step 2: Only after validation passes, proceed with webhook
    console.log('✅ VIP form validation passed - proceeding with webhook submission...');
    setIsSubmitting(true);
    
    try {
      // Step 3: Prepare webhook payload
      const payload = {
        email: email.trim(),
        formName: 'VIP Community Signup - 15% Discount',
        source: 'vip_15_percent_discount',
        timestamp: new Date().toISOString(),
        discount_code: "VIP15OFF",
        discount_percentage: 15,
        form_location: "homepage_bottom_cta"
      };
      
      console.log('📦 Sending VIP discount signup to webhook:', payload);
      
      // Step 4: Send to Make.com webhook with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8-second timeout
      
      const response = await fetch('https://hook.us2.make.com/om58t37pnhdignm5mo44x1lcfstz4ck1', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      console.log('📡 Webhook response status:', response.status);
      
      if (response.ok) {
        // Step 5: Success - show confirmation and reset form
        console.log('✅ VIP discount signup successful');
        setSubmitStatus('success');
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setEmail('');
          setSubmitStatus('idle');
        }, 3000);
      } else {
        throw new Error(`Webhook failed with status: ${response.status}`);
      }
      
    } catch (error) {
      console.error('❌ VIP discount signup error:', error);
      
      if (error instanceof DOMException && error.name === 'AbortError') {
        setErrorMessage('Request timed out. Please try again.');
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <>
      {/* Success message */}
      {submitStatus === 'success' && (
        <div className="mb-4 p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-start">
          <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-green-300 font-medium">Discount Claimed Successfully! 🎉</p>
            <p className="text-green-200 text-sm mt-1">Check your inbox for your 15% discount code.</p>
          </div>
        </div>
      )}
      
      {/* Error message */}
      {submitStatus === 'error' && (
        <div className="mb-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-start">
          <AlertTriangle className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-red-300 text-sm">{errorMessage}</p>
        </div>
      )}
      
      {/* Form - only show if not successful */}
      {submitStatus !== 'success' && (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input 
            type="email" 
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              // Clear error when user types
              if (submitStatus === 'error') {
                setSubmitStatus('idle');
                setErrorMessage('');
              }
            }}
            placeholder="Your email address" 
            className={`flex-grow p-3 rounded-lg bg-white/10 border ${
              submitStatus === 'error' ? 'border-red-500' : 'border-purple-500/30'
            } text-white focus:outline-none focus:ring-2 ${
              submitStatus === 'error' ? 'focus:ring-red-500' : 'focus:ring-purple-500'
            } transition-colors`}
            required
            disabled={isSubmitting}
          />
          <button 
            type="submit"
            disabled={isSubmitting || !email.trim()}
            className="whitespace-nowrap px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg text-white font-medium transition-all hover:shadow-lg hover:shadow-purple-600/20 hover:translate-y-[-2px] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:transform-none flex items-center justify-center"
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
              'CLAIM MY 15% DISCOUNT'
            )}
          </button>
        </form>
      )}
    </>
  );
};

const Homepage: React.FC = () => {
  const [pageLoaded, setPageLoaded] = useState(false);
  const homeRef = useRef<HTMLDivElement>(null);
  const { openTrialModal, openNeuralAdvantageModal } = useModal();

  // Force scroll to top on component mount
  useEffect(() => {
    // Force immediate scroll to top with timeout to ensure it happens after render
    window.scrollTo(0, 0);
    
    // Set a timeout to scroll again after a brief delay to ensure page is fully rendered
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
      console.log("Homepage: Forced scroll to top after delay");
    }, 50);
    
    // Mark page as loaded
    setPageLoaded(true);
    console.log("Homepage component mounted, forced scroll to top");

    // Check for any deep links or hash navigation
    const hash = window.location.hash;
    if (hash && hash.length > 0) {
      // If there's a hash, scroll to that section after a delay
      const hashTimer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          console.log(`Scrolling to hash: ${hash}`);
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      
      return () => {
        clearTimeout(hashTimer);
        clearTimeout(timer);
      };
    }
    
    return () => clearTimeout(timer);
  }, []);

  // Set body overflow to auto to ensure scrolling works properly
  useEffect(() => {
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div 
      ref={homeRef} 
      className={`home-container ${pageLoaded ? 'page-loaded' : ''}`}
      data-testid="homepage"
    >
      {/* 1. Hero section (first as requested) */}
      <ModernHero />

      {/* Email Signup Section for Exclusive Offers */}
      <section className="py-12 px-4">
        <div className="max-w-xl mx-auto">
          <ExclusiveOffersForm />
        </div>
      </section>
      
      {/* Business Function Transformations Section - ENHANCED */}
      <section className="py-20 px-4 bg-background-light/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-500/5 rounded-full filter blur-[100px] animate-pulse" style={{ animationDuration: "15s" }}></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-indigo-500/5 rounded-full filter blur-[100px] animate-pulse" style={{ animationDuration: "20s", animationDelay: "2s" }}></div>
            
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.03)_1px,transparent_1px),linear-gradient(to_right,rgba(147,51,234,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30"></div>
            
            {/* Flowing Lines */}
            <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
            <div className="absolute right-0 top-3/4 h-px w-full bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
          </div>
          
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
              <span className="text-sm font-medium bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text text-transparent">MEASURABLE OUTCOMES</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cosmic-gradient-text">Business Function Transformations</h2>
            
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Witness the extraordinary impact our neural platform delivers across core business functions—each implementation completed in just 4 hours.
            </p>
          </div>
          
          {/* Enhanced container with 3D effects, animation, and better visual hierarchy */}
          <div className="bg-gradient-to-br from-background-dark/80 via-background-dark/60 to-purple-900/10 backdrop-blur-lg rounded-xl p-8 md:p-10 border border-purple-500/30 shadow-lg transition-all duration-500 hover:shadow-purple-500/10 relative overflow-hidden group">
            {/* Animated background effects */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-[scanlight_4s_ease-in-out_infinite_alternate]"></div>
              <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-[scanlight_3.5s_ease-in-out_infinite_alternate_0.5s]"></div>
              <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-[scanlight_4.5s_ease-in-out_infinite_alternate_1s]"></div>
            </div>
            
            {/* Enhanced Metrics Grid */}
            <BusinessMetricsGrid />
            
            {/* CTA Button - Updated to match hero section */}
            <div className="mt-12 flex justify-center">
              <NeuralAdvantageButton 
                onClick={openNeuralAdvantageModal}
                className="w-full sm:w-auto" 
                trackingId="business-functions-neural-advantage-cta"
                section="Business Function Transformations"
              />

              <p className="text-gray-400 text-sm mt-4">
                See how our platform can transform your specific business function within days
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* 2. Service-Specific Transformations Section */}
      <Services />

      {/* Competitive Comparison */}
      <CompetitiveComparison />

      {/* Neural Sales Narrative Section */}
      <section className="py-20 px-4 relative z-10">
        <NeuroAISalesNarrative />
      </section>

      {/* Don't Let Competitors Outpace You Card - Moved to bottom of page */}
      <section className="text-center mb-20 px-4">
        <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-8 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
          <div className="relative z-10">
            {/* Title */}
            <h2 className="text-4xl font-bold mb-6 text-purple-300 font-space">
              Don't Let Competitors Outpace You
            </h2>
            
            {/* Subtitle */}
            <h3 className="text-3xl font-bold mb-4 text-white">
              Secure Your Market Advantage Today
            </h3>
            
            {/* Main text */}
            <p className="text-xl text-gray-300 mb-4">
              Every day you delay, your competitors are actively implementing
              our neural solutions and capturing critical market opportunities
              that should be yours.
            </p>
            
            <p className="text-xl mb-8">
              The opportunity cost of waiting is <span className="text-purple-500 font-bold">$1,750 per Week</span> in lost revenue.
            </p>
            
            {/* Never Miss a Deal Section */}
            <div className="max-w-xl mx-auto mb-12">
              <div className="bg-purple-900/30 backdrop-blur-md rounded-lg p-6 border border-purple-500/20" id="vip-discount-section">
                <h3 className="text-xl font-bold mb-4 text-white">Never Miss a Deal! 🎉</h3>
                <p className="text-gray-200 mb-4">
                  Join our VIP list today and get <span className="text-yellow-300 font-bold">15% OFF</span> your purchase plus:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">24-hour discount validity</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">Early access to new features</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">Premium support priority</span>
                  </div>
                </div>
                
                <VIPDiscountForm />
                
                <p className="text-xs text-gray-400 mt-3 text-center">
                  By joining, you'll be first to know about our latest deals and exclusive offers.
                </p>
              </div>
            </div>

            {/* Button Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              <button 
                onClick={openTrialModal}
                className="py-4 px-6 rounded-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 text-white font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/20 flex items-center justify-center"
              >
                <span>Initiate Strategic Advantage</span>
                <Rocket className="ml-2 h-5 w-5" />
              </button>
              
              <a 
                href="tel:16614510575"
                className="py-4 px-6 rounded-lg bg-white/5 border border-purple-500/20 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                <span>Talk to AI Strategist Now</span>
              </a>
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="flex flex-col items-center">
                <Shield className="w-5 h-5 text-green-400 mb-1" />
                <span className="text-xs text-gray-400">100% Risk-Free Guarantee</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="w-5 h-5 text-purple-400 mb-1" />
                <span className="text-xs text-gray-400">4-Hour Implementation</span>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="w-5 h-5 text-yellow-400 mb-1" />
                <span className="text-xs text-gray-400">ROI in 30 Days or Less</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ready to Dominate Your Market CTA Section - Moved below competitors section */}
      <section className="py-16 px-4 relative z-10">
        <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-8 shadow-2xl relative overflow-hidden max-w-4xl mx-auto conversion-optimized-cta">
          <div className="relative z-10">
            {/* Scarcity indicator */}
            
            <h3 className="text-4xl font-bold mb-4 cosmic-gradient-text conversion-headline">
              Stop Losing $7,000 Monthly to Inefficient Systems
            </h3>
            <p className="text-xl text-gray-200 mb-6 max-w-3xl mx-auto leading-relaxed conversion-description">
            </p>
            <p className="text-xl text-gray-200 mb-6 max-w-3xl mx-auto leading-relaxed conversion-description font-space font-medium">
              While you consider options, competitors are capturing <span className="text-green-400 font-bold">$47,000 in revenue</span> monthly using our A.I. strategist. 
              <span className="block mt-2 text-purple-300 font-semibold">Your custom profit recovery plan deploys in 4 hours, not weeks.</span>
            </p>
            
            {/* Social proof numbers */}
            <div className="flex justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">$2.3M</div>
                <div className="text-sm text-gray-400">Additional Revenue Generated for Clients This Year</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">250+</div>
                <div className="text-sm text-gray-400">Elite Clients Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">385%</div>
                <div className="text-sm text-gray-400">Average ROI</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Enhanced Primary CTA with urgency */}
              <a
                href="tel:16614510575"
                className="conversion-optimized-primary-cta group relative overflow-hidden rounded-lg px-10 py-6 font-bold shadow-2xl text-white flex items-center justify-center transform transition-all duration-300 hover:scale-105 min-w-[320px] bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 border-2 border-green-400 hover:border-green-300"
              >
                {/* Animated background shine */}
                <div className="absolute inset-0 w-1/3 bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-all duration-1000 ease-in-out"></div>
                
                {/* Pulsing urgency indicator */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full animate-ping"></div>
                
                <Phone className="mr-2 h-6 w-6" />
                <span className="relative z-10">Secure My Strategic Solution</span>
              </a>
              
              {/* Enhanced Secondary CTA */}
              <button 
                onClick={openTrialModal}
                className="px-10 py-6 rounded-lg border-2 border-green-500/50 text-green-300 hover:bg-green-500/10 hover:border-green-400 transition-all font-medium text-xl min-w-[280px] group"
              >
                <BarChart3 className="mr-2 h-6 w-6 inline group-hover:scale-110 transition-transform" />
                Calculate My Potential ROI
              </button>
            </div>
            
            {/* Enhanced Trust Badges with specific metrics */}
            <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-8">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-sm text-white font-medium">4-Hour Implementation</span>
                <span className="text-xs text-gray-400">vs 6+ weeks competitors</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-2">
                  <Shield className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-sm text-white font-medium">Money-Back Guarantee</span>
                <span className="text-xs text-gray-400">100% satisfaction or refund</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-2">
                  <TrendingUp className="w-6 h-6 text-amber-400" />
                </div>
                <span className="text-sm text-white font-medium">385% ROI Verified</span>
                <span className="text-xs text-gray-400">independently audited results</span>
              </div>
            </div>
            
            {/* Urgency countdown timer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                Session slots reset in: <span className="text-red-400 font-mono font-bold">23:47:32</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ready to Dominate Your Market CTA Section - Moved above footer */}
      <section className="py-16 px-4 relative z-10">
      </section>
    </div>
  );
};

export default Homepage;