import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, CheckCircle, Star, Sparkles, Globe, Rocket, CloudLightning as Lightning, Crown, BarChart3, Phone, Calendar, Package, Brain, ArrowRight, Zap, Flame, Award, BadgeCheck, TrendingUp } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { submitNeuralAdvantageForm, sendNeuralAdvantageWebhook } from '../utils/webhookService';
import { sendNeuralWebhook } from '../utils/neuralWebhookService';
import { useModal } from '../context/ModalContext';
import AnimatedHeroBackground from './AnimatedHeroBackground';
import EnhancedFeatureCard from './EnhancedFeatureCard';
import EnhancedHeadline from './EnhancedHeadline';
import NeuralAdvantageButton from './NeuralAdvantageButton';

const ModernHero: React.FC = () => {
  // State for form submission
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { openTrialModal, scrollToSection, openStrategicConsultation, openNeuralAdvantageModal } = useModal();
  const [activeFeature, setActiveFeature] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  // State for button click tracking
  const mousePosition = useRef({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasViewed, setHasViewed] = useState(false);

  // Key benefits that will rotate - improved copy and messaging
  const keyBenefits = [
    {
      title: "385% Higher ROI",
      description: "Measurable business impact from day one",
      icon: BarChart3,
      color: "from-green-600/30 to-emerald-600/30"
    },
    {
      title: "Quantum-Secure Data",
      description: "Military-grade protection for your business",
      icon: Shield,
      color: "from-blue-600/30 to-sky-600/30"
    },
    {
      title: "Neural Self-Optimization",
      description: "AI that evolves with your specific needs",
      icon: Brain,
      color: "from-purple-600/30 to-indigo-600/30"
    },
    {
      title: "4-Hour Deployment",
      description: "While competitors take 6+ weeks",
      icon: Lightning,
      color: "from-amber-600/30 to-yellow-600/30"
    }
  ];

  // Navigate to consultation page
  const handleConsultationClick = () => {
    navigate('/consultation');
  };

  // Rotate through key benefits
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % keyBenefits.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [keyBenefits.length]);

  // Enhanced parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { clientX, clientY } = e;
      const { width, height, left, top } = heroRef.current.getBoundingClientRect();
      
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      
      mousePosition.current = { x, y };
      
      const elements = heroRef.current.querySelectorAll('.parallax-element');
      
      elements.forEach(element => {
        if (element instanceof HTMLElement) {
          const speed = parseFloat(element.getAttribute('data-speed') || '5');
          const moveX = x * speed;
          const moveY = y * speed;
          
          // Add smooth transition for more elegant movement
          element.style.transition = 'transform 0.2s cubic-bezier(0.25, 0.1, 0.25, 1.0)';
          element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Handle scroll effects for animations
  useEffect(() => {
    const handleScroll = () => {
      // Update scroll state for animation triggers
      setIsScrolled(window.scrollY > 100);
      
      if (window.scrollY > 100 && !hasViewed) {
        setHasViewed(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasViewed]);

  // Handle Neural Advantage button click
  const handleNeuralAdvantageClick = () => {
    setIsFormSubmitting(true);
    console.log('Neural advantage button clicked in ModernHero');
    
    // Using the application's modal context to open the form
    // This is now handled by the shared modal context across the application
    openNeuralAdvantageModal();
    setIsFormSubmitting(false);
  };

  // Ensure we're at the top of the page when the hero component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
    console.log("ModernHero component mounted - scrolled to top");
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 lg:px-6 hero-section"
      id="hero"
      data-testid="modern-hero"
    >
      {/* Enhanced Background with Advanced Grid Overlay */}
      <AnimatedHeroBackground 
        animationType="combined"
        colorScheme="purple"
        intensity="moderate" // Reduced from "intense" to "moderate" to make text more readable
        speed="medium"
        interactive={true}
      />
      
      {/* Enhanced Grid Pattern - Animated and more visually striking */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(147,51,234,0.05)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30 animate-pulse">
        {/* Enhanced animated diagonal lines */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(147,51,234,0.05)_1px,transparent_1px)] bg-[size:80px_80px] opacity-50 animate-[gradient_15s_ease_infinite]"></div>
        
        {/* Enhanced animated radial gradient that follows cursor */}
        <div className="absolute inset-0 radial-spotlight opacity-60 mix-blend-soft-light"></div>
        
        {/* Enhanced scan lines */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-screen bg-[linear-gradient(0deg,transparent_0%,rgba(147,51,234,0.12)_10%,transparent_20%)] animate-scanline" style={{animationDuration: "8s"}}></div>
        </div>
        
        {/* Glowing dots at intersections */}
        <div className="absolute inset-0 grid-intersection-dots animate-pulse" style={{animationDuration: "4s"}}></div>
        
        {/* New floating geometric elements */}
        <div className="absolute left-[10%] top-[15%] w-24 h-24 border border-purple-500/20 rounded-full transform rotate-45 opacity-30 animate-float" style={{animationDuration: "15s"}}></div>
        <div className="absolute right-[15%] top-[35%] w-16 h-16 border border-indigo-500/20 transform rotate-12 opacity-20 animate-float" style={{animationDuration: "12s", animationDelay: "2s"}}></div>
        <div className="absolute left-[20%] bottom-[20%] w-20 h-20 border-2 border-purple-500/10 rounded-xl transform -rotate-12 opacity-15 animate-float" style={{animationDuration: "18s", animationDelay: "1s"}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto w-full z-10 pt-24 pb-16 md:py-24 lg:py-32">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative">
          {/* Animated glow accent */}
          <div className="absolute -inset-[100px] bg-gradient-conic from-purple-500/0 via-purple-500/20 to-purple-500/0 opacity-30 blur-3xl animate-[spin_20s_linear_infinite]"></div>
        
          {/* Hero Content - Enhanced with better typography and layout */}
          <div className="lg:col-span-6 space-y-8">
            <div className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Premium Badge with improved visuals */}
              <div 
                className="premium-badge-magnetic inline-flex items-center px-1 pr-3 py-1 mb-8 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 backdrop-blur-lg border border-purple-500/30 shadow-lg shadow-purple-500/5 group"
                role="img"
                aria-label="Premium AI Technology Badge - Elevating AI Technology"
                tabIndex={0}
              >
                <div className="bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full p-1 mr-2">
                  <Crown className="crown-icon w-3 h-3 text-white" />
                </div>
                <span className="text-shimmer text-sm font-medium bg-gradient-to-r from-[#B829F7] to-[#DA2FFF] bg-clip-text text-transparent tracking-wider">
                  ELEVATING AI TECHNOLOGY
                </span>
              </div>
              
              {/* Main headline with improved contrast for readability */}
              <EnhancedHeadline
                tag="h1"
                effect="glitch"
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-space reveal-animation bg-gradient-to-br from-white via-purple-100 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
              >
                Dominate and strategically outperform your competition.
              </EnhancedHeadline>
              
              {/* Enhanced Subheadline with better formatting and emphasis */}
              <p className="text-xl md:text-2xl text-white font-light mb-8 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] reveal-animation bg-clip-text bg-gradient-to-r from-white via-purple-200 to-white animate-gradient-slow relative group transition-all duration-500">
                <span className="relative inline-block pulsing-glow transform transition-all duration-300 hover:translate-y-[-2px]">
                  <span className="relative z-10 pulsing-glow-text font-space">Gain the competitive edge with immediate transformations and quantifiable advantages for your business.</span>
                </span>
              </p>
              
              {/* Enhanced CTA Buttons with better animation */}
              <div className="flex flex-col sm:flex-row gap-4 reveal-animation transform transition-all duration-300" style={{animationDelay: "0.4s"}}>
                <NeuralAdvantageButton 
                  onClick={handleNeuralAdvantageClick}
                  className="w-full sm:w-auto" 
                  trackingId="hero-neural-advantage-cta"
                  section="Hero Section"
                  disabled={isFormSubmitting}
                />
                
                <button 
                  onClick={() => scrollToSection('pricing-section')}
                  className="relative overflow-hidden rounded-lg px-8 py-5 font-medium text-white shadow-md transition-all duration-300 border border-purple-500/30 group hover:border-purple-500/60 hover:bg-purple-500/10 hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto"
                >
                  {/* Glass effect background */}
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/10 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1Ii8+PC9zdmc+')]"></div>
                  
                  {/* Button content */}
                  <div className="relative z-10 flex items-center">
                    <span className="font-space tracking-wide">Explore Elite Solutions</span>
                    <div className="relative ml-2 h-5 w-5 transition-all duration-300 group-hover:rotate-12">
                      <Rocket className="h-5 w-5" />
                      {/* Animated exhaust flame on hover */}
                      <div className="absolute bottom-0 left-1/2 h-0 w-1 -translate-x-1/2 bg-gradient-to-t from-orange-500 via-yellow-500 to-transparent opacity-0 blur-sm transition-all duration-300 group-hover:h-4 group-hover:opacity-100"></div>
                    </div>
                  </div>
                </button>
              </div>

              {/* Additional CTA Buttons - second row */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4 reveal-animation transform transition-all duration-500" style={{animationDelay: "0.6s"}}>
                <a 
                  href="tel:16614510575"
                  className="group relative overflow-hidden rounded-lg px-8 py-5 font-medium text-white shadow-md transition-all duration-300 border border-cyan-500/30 hover:border-cyan-500/60 hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto backdrop-blur-sm"
                >
                  {/* Glass effect background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm transition-all duration-300 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1Ii8+PC9zdmc+')]"></div>
                  
                  {/* Button content */}
                  <div className="relative z-10 flex items-center justify-center">
                    <Phone className="h-5 w-5 mr-2 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="font-space tracking-wide">Talk to AI Receptionist</span>
                  </div>
                  
                  {/* Subtle pulse effect */}
                  <div className="absolute inset-0 -z-10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 animate-pulse rounded-lg bg-cyan-500/10"></div>
                  </div>
                </a>
                
                <button 
                  onClick={handleConsultationClick}
                  className="group relative overflow-hidden rounded-lg px-8 py-5 font-medium text-white shadow-md transition-all duration-300 border border-green-500/30 hover:border-green-500/60 hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto backdrop-blur-sm"
                >
                  {/* Glass effect background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm transition-all duration-300 group-hover:from-green-500/30 group-hover:to-emerald-500/30 after:content-[''] after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIG9jdGF2ZXM9IjMiIHNlZWQ9IjEwMCIgc3RpdGNoVGlsZXM9InN0aXRjaCIgYmFzZUZyZXF1ZW5jeT0iLjA1IiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1Ii8+PC9zdmc+')]"></div>
                  
                  {/* Button content */}
                  <div className="relative z-10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 mr-2 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="font-space tracking-wide">Schedule Consultation</span>
                  </div>
                  
                  {/* Subtle pulse effect */}
                  <div className="absolute inset-0 -z-10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 animate-pulse rounded-lg bg-green-500/10"></div>
                  </div>
                </button>
              </div>
              
              {/* Enhanced Social Proof Section */}
              <div className="mt-10 pt-6 border-t border-white/10 reveal-animation transform transition-all duration-300 hover:border-purple-500/20" style={{animationDelay: "0.8s"}}>
                <div className="flex flex-col">
                  {/* Enhanced Rating Display */}
                  <div className="flex flex-col transform transition-all duration-300 hover:translate-y-[-5px]">
                    <div className="flex items-center mb-1 group">
                      <div className="flex relative">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const delays = [0, 200, 400, 600, 800];
                          return (
                            <Star 
                              key={i} 
                              className="w-5 h-5 text-yellow-400 fill-yellow-400 animate-pulse relative transition-transform duration-300 group-hover:scale-110" 
                              style={{ 
                                animationDelay: `${delays[i]}ms`,
                                filter: "drop-shadow(0 0 3px rgba(250, 204, 21, 0.3))"
                              }} 
                            />
                          );
                        })}
                        <span className="absolute -right-12 -top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs text-yellow-300 bg-yellow-400/10 rounded-full px-2 py-0.5">Verified</span>
                      </div>
                      <div className="ml-2 font-medium text-white bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">4.9/5</div>
                      <div className="ml-2 text-xs text-green-400 flex items-center">
                        <span className="mr-1">↑</span>
                        <span>12% this month</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-300 transition-colors duration-300 group-hover:text-gray-200">Based on 250 client reviews</div>
                  </div>
                  
                  {/* Enhanced Trust Badges */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="flex items-center p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-[#B829F7]/10 transition-all duration-300 hover:border-[#B829F7]/40 hover:bg-white/10 hover:transform hover:translate-y-[-2px] hover:neon-glow group">
                      <div className="p-1.5 mr-2 sm:mr-3 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-full transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-emerald-500/40 group-hover:to-green-500/40 group-hover:shadow-lg group-hover:shadow-emerald-500/30 premium-badge-magnetic">
                        <BadgeCheck className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 drop-shadow-glow" />
                      </div>
                      <div className="text-xs sm:text-sm transition-all duration-300 flex-1">
                        <div className="font-semibold text-white tracking-wide group-hover:text-emerald-100 transition-colors leading-tight">SOC 2 Type II</div>
                        <div className="text-gray-400 text-[10px] sm:text-xs group-hover:text-gray-300 transition-colors leading-tight">Enterprise Security</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-[#B829F7]/10 transition-all duration-300 hover:border-[#B829F7]/40 hover:bg-white/10 hover:transform hover:translate-y-[-2px] hover:neon-glow group">
                      <div className="p-1.5 mr-2 sm:mr-3 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-full transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-amber-500/40 group-hover:to-yellow-500/40 group-hover:shadow-lg group-hover:shadow-amber-500/30 premium-badge-magnetic">
                        <Award className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 drop-shadow-glow" />
                      </div>
                      <div className="text-xs sm:text-sm transition-all duration-300 flex-1">
                        <div className="font-semibold text-white tracking-wide group-hover:text-amber-100 transition-colors leading-tight">ISO 27001</div>
                        <div className="text-gray-400 text-[10px] sm:text-xs group-hover:text-gray-300 transition-colors leading-tight">Certified System</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-[#B829F7]/10 transition-all duration-300 hover:border-[#B829F7]/40 hover:bg-white/10 hover:transform hover:translate-y-[-2px] hover:neon-glow group">
                      <div className="p-1.5 mr-2 sm:mr-3 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-full transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-blue-500/40 group-hover:to-indigo-500/40 group-hover:shadow-lg group-hover:shadow-blue-500/30 premium-badge-magnetic">
                        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 drop-shadow-glow" />
                      </div>
                      <div className="text-xs sm:text-sm transition-all duration-300 flex-1">
                        <div className="font-semibold text-white tracking-wide group-hover:text-blue-100 transition-colors leading-tight">GDPR & CCPA</div>
                        <div className="text-gray-400 text-[10px] sm:text-xs group-hover:text-gray-300 transition-colors leading-tight">Privacy Compliant</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-3 sm:mt-4" data-testid="neural-advantage-stats">
              <p className="text-sm text-gray-400 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
                While competitors remain stuck, our clients achieve 385% ROI in weeks
              </p>
            </div>
          </div>
          
          {/* Enhanced Hero Visual Element with more dynamic effects */}
          <div className="lg:col-span-6 relative transform perspective-1000">
            <div className={`transition-all duration-1000 delay-300 transform ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {/* Spline 3D Animation */}
              <div className="relative mb-8 rounded-xl overflow-hidden border border-purple-500/30 shadow-2xl">
                <spline-viewer 
                  url="https://prod.spline.design/NyahGPMeopb36Ypx/scene.splinecode"
                  style={{ width: '100%', height: '400px', background: 'transparent' }}
                  className="rounded-xl"
                />
                {/* Overlay glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/20 to-transparent pointer-events-none rounded-xl"></div>
              </div>
              
              {/* Integrated EnhancedFeatureCard component */}
              <EnhancedFeatureCard />

              {/* AI Accuracy Stats Card - Improved positioning and design */}
              <div className="absolute top-10 -right-6 sm:right-0 md:right-10 z-20 parallax-element cursor-default transform hover:scale-105 transition-transform duration-300" data-speed="2" style={{ transform: "scale(0.8)", maxWidth: "80%" }}>
                <div className="relative group transform transition-all duration-300 hover:rotate-[2deg]">
                  {/* Enhanced glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#B829F7] to-indigo-600 rounded-lg blur-xl opacity-70 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-1000 animate-pulse" style={{animationDuration: "3s"}}></div>
                  <div className="relative p-4 bg-background-dark/90 backdrop-blur-xl rounded-lg border border-[#B829F7]/30 shadow-2xl group-hover:border-[#B829F7]/50 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-gradient-to-r from-indigo-500 to-[#B829F7] rounded-full h-3 w-3 animate-pulse"></div>
                      <div className="text-sm font-semibold text-[#B829F7] tracking-wide">AI Accuracy</div>
                    </div>
                    <div className="flex items-end">
                      <div className="text-3xl font-bold bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent mr-2">98.7%</div>
                      <div className="text-xs font-medium text-green-400 flex items-center pb-1">
                        <span className="mr-1">↑</span>
                        <span>32%</span>
                      </div>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[98%] bg-gradient-to-r from-[#B829F7] to-[#DA2FFF] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* #1 AI Platform Badge - Improved visibility */}
              <div className="absolute -bottom-4 -left-4 z-20 parallax-element cursor-default transform hover:scale-110 transition-transform duration-300" data-speed="3">
                <div className="relative group transform transition-all duration-300 hover:rotate-[5deg]">
                  {/* Enhanced glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#B829F7] to-[#DA2FFF] rounded-full blur-xl opacity-70 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-1000 animate-pulse" style={{animationDuration: "4s"}}></div>
                  <div className="relative py-2 px-5 bg-background-dark/90 backdrop-blur-xl rounded-full border border-[#B829F7]/30 shadow-lg group-hover:border-[#B829F7]/50 transition-all duration-300 neon-glow">
                    <div className="text-sm font-medium flex items-center">
                      <div className="mr-2 p-1 bg-gradient-to-br from-[#B829F7] to-[#DA2FFF] rounded-full group-hover:shadow-md group-hover:shadow-[#B829F7]/30 transition-all duration-300">
                        <CheckCircle className="w-3 h-3 text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                      </div>
                      <span className="text-transparent bg-gradient-to-r from-white to-[#DA2FFF] bg-clip-text font-semibold tracking-wide">
                        #1 AI Platform 2025
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Glowing Orb Top Right */}
              <div className="absolute -top-20 -right-20 parallax-element transform transition-all duration-700 hover:scale-110" data-speed="2">
                <div className="relative w-40 h-40 transform transition-all duration-500 hover:rotate-45">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/30 to-indigo-700/20 blur-3xl animate-pulse" style={{animationDuration: "6s"}}></div>
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500/40 to-indigo-600/20 blur-xl animate-pulse" style={{ animationDelay: '0.5s', animationDuration: "8s" }}></div>
                  <div className="absolute inset-16 rounded-full bg-gradient-to-br from-purple-400/50 to-indigo-500/30 blur-md animate-float" style={{animationDuration: "10s"}}></div>
                </div>
              </div>
              
              {/* Bottom particle effect */}
              <div className="absolute bottom-0 left-0 w-full h-40 overflow-hidden">
                <div className="particle-container pointer-events-none">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div
                      key={i}
                      className="particle"
                      style={{
                        '--delay': `${i * 0.3}s`,
                        '--size': `${Math.random() * 3 + 1}px`,
                        '--x': `${Math.random() * 100}%`,
                        '--y': `${Math.random() * 100}%`,
                        '--duration': `${Math.random() * 10 + 5}s`,
                      } as React.CSSProperties}
                    ></div>
                  ))}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={`spark-${i}`}
                      className="spark-particle"
                      style={{
                        '--delay': `${i * 0.8 + 1}s`,
                        '--size': `${Math.random() * 4 + 2}px`,
                        '--x': `${Math.random() * 100}%`,
                        '--y': `${Math.random() * 100}%`,
                        '--color': `hsl(${250 + Math.random() * 60}, 100%, 70%)`,
                        '--duration': `${Math.random() * 3 + 2}s`,
                      } as React.CSSProperties}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient Fade for smoother transition - reduced opacity for better text visibility */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background-dark via-background-dark/70 to-transparent z-10"></div>
      
      {/* Add CSS animations */}
      <style jsx>{`
        .split-text-animation > span {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          animation: splitReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .split-text-animation > span:nth-child(1) {
          animation-delay: 0.1s;
        }
        
        .split-text-animation > span:nth-child(2) {
          animation-delay: 0.3s;
        }
        
        @keyframes splitReveal {
          to { opacity: 1; transform: translateY(0); }
        }
        
        .spark-particle {
          position: absolute;
          width: var(--size);
          height: var(--size);
          background: var(--color, white);
          border-radius: 50%;
          filter: blur(1px);
          opacity: 0;
          box-shadow: 0 0 8px 2px var(--color, rgba(147, 51, 234, 0.6));
          animation: sparkFloat var(--duration) ease-out var(--delay) infinite;
        }
        
        @keyframes sparkFloat {
          0% { 
            transform: translate(calc(var(--x) - 50%), 100%) scale(0); 
            opacity: 0; 
          }
          10% { 
            opacity: 1; 
            transform: translate(calc(var(--x) - 50%), calc(var(--y) - 10%)) scale(1); 
          }
          100% { 
            opacity: 0; 
            transform: translate(calc(var(--x) - 50%), -100%) scale(0); 
          }
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        @keyframes gradient-slow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-slow {
          animation: gradient-slow 6s ease infinite;
          background-size: 200% 100%;
        }

        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 0.6; }
          80% { opacity: 0; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        
        .grid-intersection-dots::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle at center, rgba(147, 51, 234, 0.2) 1px, transparent 1px);
          background-size: 60px 60px;
          background-position: center;
          mask-image: linear-gradient(to bottom, transparent, black, transparent);
          animation: dots-pulse 4s ease-in-out infinite;
        }
        
        @keyframes dots-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        .reveal-animation {
          animation: reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
          transform: translateY(20px);
        }
        
        @keyframes reveal {
          to { opacity: 1; transform: translateY(0); }
        }
        
        .radial-spotlight {
          background: radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(147, 51, 234, 0.15), transparent 70%);
        }

        .hero-section {
          perspective: 1000px;
          transform-style: preserve-3d;
        }

        @keyframes bounce-micro {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }

        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .particle {
          position: absolute;
          width: var(--size);
          height: var(--size);
          background: white;
          border-radius: 50%;
          left: var(--x);
          bottom: 0;
          opacity: 0;
          box-shadow: 0 0 10px 2px rgba(147, 51, 234, 0.4);
          animation: float var(--duration) ease-in infinite;
          animation-delay: var(--delay);
        }
        
        @keyframes float {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 0.8; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default ModernHero;