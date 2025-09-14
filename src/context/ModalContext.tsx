import React, { createContext, useState, useContext, ReactNode } from 'react';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';

interface ModalContextType {
  trialModalOpen: boolean;
  demoModalOpen: boolean;
  contactModalOpen: boolean;
  discountModalOpen: boolean;
  neuralAdvantageModalOpen: boolean;
  contactFormOpen: boolean;
  strategicConsultationOpen: boolean;
  scrollToSection: (sectionId: string) => void;
  openTrialModal: () => void;
  closeTrialModal: () => void;
  openDemoModal: () => void;
  closeDemoModal: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
  openNeuralAdvantageModal: () => void;
  closeNeuralAdvantageModal: () => void;
  openDiscountModal: () => void;
  closeDiscountModal: () => void;
  openContactForm: () => void;
  closeContactForm: () => void;
  openStrategicConsultation: () => void;
  closeStrategicConsultation: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [neuralAdvantageModalOpen, setNeuralAdvantageModalOpen] = useState(false);
  const [discountModalOpen, setDiscountModalOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [strategicConsultationOpen, setStrategicConsultationOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    try {
      const section = document.getElementById(sectionId);
      if (section) {
        const headerOffset = 100; // Adjust for header height
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else {
        console.warn(`Section with ID "${sectionId}" not found`);
      }
    } catch (error) {
      console.error('Error during scroll:', error);
    }
  };
  
  // Apply glitch effect to the button that was clicked
  const applyGlitchToClickedButton = () => {
    // Find the last clicked button (if it exists)
    setTimeout(() => {
      const clickedButton = document.activeElement;
      if (clickedButton instanceof HTMLElement && 
          (clickedButton.tagName === 'BUTTON' || clickedButton.getAttribute('role') === 'button')) {
        applyGlitchEffect(clickedButton);
      }
    }, 10);
  };
  
  // Trial modal functions
  const openTrialModal = () => {
    applyGlitchToClickedButton();
    setTrialModalOpen(true);
  };
  const closeTrialModal = () => setTrialModalOpen(false);
  
  // Demo modal functions
  const openDemoModal = () => {
    applyGlitchToClickedButton();
    setDemoModalOpen(true);
  };
  const closeDemoModal = () => setDemoModalOpen(false);
  
  // Contact modal functions
  const openContactModal = () => {
    applyGlitchToClickedButton();
    setContactModalOpen(true);
  };
  const closeContactModal = () => setContactModalOpen(false);
  
  // Discount modal functions
  const openNeuralAdvantageModal = () => {
    applyGlitchToClickedButton();
    setNeuralAdvantageModalOpen(true);
  };
  const closeNeuralAdvantageModal = () => setNeuralAdvantageModalOpen(false);
  
  // Discount modal functions
  const openDiscountModal = () => {
    applyGlitchToClickedButton();
    setDiscountModalOpen(true);
  };
  const closeDiscountModal = () => setDiscountModalOpen(false);
  
  // Contact form functions
  const openContactForm = () => {
    applyGlitchToClickedButton();
    setContactFormOpen(true);
  };
  const closeContactForm = () => setContactFormOpen(false);

  // Strategic consultation functions
  const openStrategicConsultation = () => {
    applyGlitchToClickedButton();
    setStrategicConsultationOpen(true);
  };
  const closeStrategicConsultation = () => setStrategicConsultationOpen(false);

  return (
    <ModalContext.Provider 
      value={{
        trialModalOpen,
        demoModalOpen,
        contactModalOpen,
        neuralAdvantageModalOpen,
        discountModalOpen,
        contactFormOpen,
        strategicConsultationOpen,
        scrollToSection,
        openTrialModal,
        closeTrialModal,
        openDemoModal,
        closeDemoModal,
        openContactModal,
        closeContactModal,
        openNeuralAdvantageModal,
        closeNeuralAdvantageModal,
        openDiscountModal,
        closeDiscountModal,
        openContactForm,
        closeContactForm,
        openStrategicConsultation,
        closeStrategicConsultation
      }}
      data-modal-context
      data-modal-context
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};