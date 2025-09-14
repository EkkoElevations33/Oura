import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Star, Sparkles, Zap, Timer, Users, TrendingUp, Orbit, Atom, Shield, Satellite, Telescope, Brain, Cpu, Lightbulb, Award, Infinity, Home as Comet, BarChart3, CheckCircle, TrendingUp as Growth, Trophy, Quote, Briefcase, Medal, FileCheck, Lock, Zap as Lightning, Database, LineChart, PieChart, AreaChart, ArrowRight, Rocket, Globe, ChevronUp, MessageSquare } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import TestimonialCarousel from './TestimonialCarousel';
import LogoCarousel from './LogoCarousel';
import FeatureComparison from './FeatureComparison';
import PricingTable from './PricingTable';
import Services from './Services';
import EnhancedHero from './EnhancedHero';
import SocialProof from './SocialProof';
import CompetitiveComparison from './CompetitiveComparison';
import Modal from './Modal';
import FormModal from './FormModal';
import ContactForm from './ContactForm';
import StrategicConsultationForm from './StrategicConsultationForm';
import FloatingCallButton from './FloatingCallButton';
import CustomCursor from './CustomCursor';
import { ModalProvider, useModal } from '../context/ModalContext';
import Navbar from './Navbar';
import CheckoutPage from '../pages/CheckoutPage';
import OrderConfirmationPage from '../pages/OrderConfirmationPage';
import Homepage from '../pages/Homepage';
import ConsultationPage from '../pages/ConsultationPage';
import ShootingStars from './animations/ShootingStars';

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

  const { 
    trialModalOpen, 
    closeTrialModal, 
    contactModalOpen,
    closeContactModal,
    discountModalOpen,
    closeDiscountModal,
    openTrialModal,
    contactFormOpen,
    closeContactForm,
    strategicConsultationOpen,
    closeStrategicConsultation
  } = useModal();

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
    <div className="min-h-screen text-white relative overflow-hidden font-space">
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
      <CustomCursor 
        size={16}
        color="#6B4CE6"
        opacity={0.8}
        hoverScale={1.5}
        glowColor="#8A6FFF"
        dotSize={4}
        dotColor="#FFFFFF"
        trailCount={8}
        trailDecay={0.4}
      />
      
      {/* Navbar - only show on non-consultation pages */}
      {!isConsultationPage && <Navbar />}
      
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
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

        {/* New Contact Form */}
        <ContactForm isOpen={contactFormOpen} onClose={closeContactForm} />
        
        {/* Strategic Consultation Form */}
        <StrategicConsultationForm 
          isOpen={strategicConsultationOpen} 
          onClose={closeStrategicConsultation}
        />
      </div>
      
      {/* Fixed call button positioned at bottom left */}
      <div className="fixed left-5 bottom-5 z-50">
        <FloatingCallButton phoneNumber="16614510575" text="Talk to 24/7 Receptionist" position="bottom-left" />
      </div>
    </div>
  );
};

function App() {
  return (
    <ModalProvider>
      <AppContent />
    </ModalProvider>
  );
}

export default App;