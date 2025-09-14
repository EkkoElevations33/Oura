import React, { useEffect, useState, useCallback, useRef, useLayoutEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Star, Sparkles, Zap, Timer, Users, TrendingUp, Orbit, Atom, Shield, Satellite, Telescope, Brain, Cpu, Lightbulb, Award, Infinity, Home as Comet, BarChart3, CheckCircle, TrendingUp as Growth, Trophy, Quote, Briefcase, Medal, FileCheck, Lock, Zap as Lightning, Database, LineChart, PieChart, AreaChart, ArrowRight, Rocket, Globe, ChevronUp, MessageSquare } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import TestimonialCarousel from './components/TestimonialCarousel';
import LogoCarousel from './components/LogoCarousel';
import FeatureComparison from './components/FeatureComparison';
import PricingTable from './components/PricingTable';
import Services from './components/Services';
import EnhancedHero from './components/EnhancedHero';
import SocialProof from './components/SocialProof';
import CompetitiveComparison from './components/CompetitiveComparison';
import AIChatCallButton from './components/AIChatCallButton';
import CustomCursor from './components/CustomCursor';
import EnhancedCustomCursor from './components/EnhancedCustomCursor';
import Footer from './components/Footer';
import { ModalProvider, useModal } from './context/ModalContext';
import { ChatbotProvider } from './context/ChatbotContext';
import ChatbotComponent from './components/ChatbotComponent';
import Navbar from './components/Navbar';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import Homepage from './pages/Homepage';
import ConsultationPage from './pages/ConsultationPage';
import FeaturesPage from './pages/FeaturesPage';
import FAQPage from './pages/FAQPage';
import NeuralAdvantageModal from './components/NeuralAdvantageModal';
import Modal from './components/Modal';
import FormModal from './components/FormModal';
import ContactForm from './components/ContactForm';
import StrategicConsultationForm from './components/StrategicConsultationForm';
import ShootingStars from './components/animations/ShootingStars';

// Animation component for section transitions
const AnimatedSection = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px 0px"
  });

  return (
    <section 
      ref={ref}
      id={id}
      className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
    >
      {children}
    </section>
  );
};

// Animated icon component
const AnimatedIcon = ({ icon: Icon, className = "" }: { icon: React.ElementType, className?: string }) => {
  return (
    <div className="relative">
      <Icon className={`cosmic-icon ${className}`} />
      <div className="cosmic-icon-glow"></div>
    </div>
  );
};

// Main App Component that includes modals
const AppContent: React.FC = () => {
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const location = useLocation();
  const isConsultationPage = location.pathname === '/consultation';
  const [currentPage, setCurrentPage] = useState<'home' | 'features' | 'consultation' | 'checkout' | 'confirmation' | 'other'>('home');

  const { 
    trialModalOpen, 
    closeTrialModal, 
    contactModalOpen,
    closeContactModal,
    discountModalOpen,
    closeDiscountModal,
    openTrialModal,
    neuralAdvantageModalOpen,
    closeNeuralAdvantageModal,
    contactFormOpen,
    closeContactForm,
    strategicConsultationOpen,
    closeStrategicConsultation
  } = useModal();

  // Determine current page based on the location
  useEffect(() => {
    const path = location.pathname;
    
    if (path === '/' || path === '') {
      setCurrentPage('home');
    } else if (path === '/features') {
      setCurrentPage('features');
    } else if (path === '/consultation') {
      setCurrentPage('consultation');
    } else if (path === '/checkout') {
      setCurrentPage('checkout');
    } else if (path === '/order-confirmation') {
      setCurrentPage('confirmation');
    } else {
      setCurrentPage('other');
    }
    
    // Log the current page for debugging
    console.log(`Current page: ${path}`);
  }, [location.pathname]);

  // Scroll to top when route changes - using useLayoutEffect for priority execution
  useLayoutEffect(() => {
    // Force a more aggressive scroll to top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto' // Use 'auto' instead of 'smooth' for immediate scrolling
    });
    console.log('Forced scroll to top on route change');
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollToTop(true);
      } else {
        setShowScrollToTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const starfieldRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (starfieldRef.current) {
        const scrollY = window.pageYOffset;
        starfieldRef.current.style.transform = `translateY(${scrollY * 0.2}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen text-white relative overflow-hidden font-space" data-page={currentPage}>
      <div className="space-bg" />
      <div ref={starfieldRef} className="parallax-stars"></div>
      
      {/* Enhanced Shooting Stars */}
      <ShootingStars 
        count={45}
        interval={2000}
        maxStars={45}
        minSize={1}
        maxSize={3}
        minDuration={3}
        maxDuration={8}
      />

      {/* Custom Cursor */}
      <EnhancedCustomCursor 
        size={24}
        color="#6366F1"
        trailCount={10}
        trailDecay={0.12}
        enabled={true}
      />
      
      {/* Navbar - only show on non-consultation pages */}
      {!isConsultationPage && <Navbar />}
      
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          {/* Add a catch-all redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        {/* Scroll to Top Button */}
        {showScrollToTop && (
          <button 
            onClick={scrollToTop}
            className="fixed bottom-6 left-0 right-0 mx-auto w-10 h-10 z-40 bg-white text-purple-900 p-3 rounded-full shadow-lg hover:bg-purple-100 transition-colors flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ChevronUp size={24} />
          </button>
        )}
        
        {/* Modals */}
        <FormModal
          isOpen={trialModalOpen}
          onClose={closeTrialModal}
          title="Begin Your Ascension"
          buttonText="Begin Your Ascension"
          successMessage="Your Journey Begins!"
          formType="trial"
        />
        
        <FormModal
          isOpen={contactModalOpen}
          onClose={closeContactModal}
          title="Contact Our Team"
          buttonText="Send Message"
          successMessage="Message Sent Successfully!"
          formType="contact"
        />
        
        <FormModal
          isOpen={discountModalOpen}
          onClose={closeDiscountModal}
          title="Claim Your 30% Early Adopter Discount"
          buttonText="Claim My Discount"
          successMessage="Your Discount Code Is Ready!"
          formType="discount"
        />

        {/* Neural Advantage Modal */}
        <NeuralAdvantageModal
          isOpen={neuralAdvantageModalOpen}
          onClose={closeNeuralAdvantageModal}
          trackingId="neural-advantage-modal-shared"
        />
        
        {/* New Contact Form */}
        <ContactForm isOpen={contactFormOpen} onClose={closeContactForm} />
        
        {/* Strategic Consultation Form */}
        <StrategicConsultationForm 
          isOpen={strategicConsultationOpen} 
          onClose={closeStrategicConsultation}
        />
      </div>
      
      {/* Footer */}
      <Footer />
      
      {/* AI Chat and Call Button (Bottom Right) */}
      <AIChatCallButton phoneNumber="16614510575" position="bottom-right" />
      
      {/* Chatbot Component (Hidden initially, opened by AIChatCallButton) */}
      <ChatbotComponent />
    </div>
  );
};

function App() {
  return (
    <ChatbotProvider>
      <ModalProvider>
        <AppContent />
      </ModalProvider>
    </ChatbotProvider>
  );
}

export default App;