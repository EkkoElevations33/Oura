import React, { useState, useRef, useEffect } from 'react';
import { X, ArrowRight, Check, AlertCircle, Brain } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import NeuralAdvantageForm from './NeuralAdvantageForm';

interface NeuralAdvantageModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackingId?: string;
}

const NeuralAdvantageModal: React.FC<NeuralAdvantageModalProps> = ({ 
  isOpen, 
  onClose,
  trackingId = 'neural-advantage-modal-shared' 
}) => {
  const { openTrialModal } = useModal();
  const [isAnimating, setIsAnimating] = useState(true);
  
  // Refs
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Body scroll lock effect
  useEffect(() => {
    if (isOpen) {
      // Lock body scroll when modal opens
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '0px'; // Prevent layout shift
      
      return () => {
        // Restore body scroll when modal closes
        document.body.style.overflow = originalStyle;
        document.body.style.paddingRight = '';
      };
    }
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
        console.log('Modal closed via Escape key');
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // Handle clicks outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node) && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  useEffect(() => {
    // Track modal view when opened
    if (isOpen) {
      console.log(`Neural Advantage Modal opened with tracking ID: ${trackingId}`);
      
      // Set animating state to false after animation completes
      setTimeout(() => setIsAnimating(false), 300);
    }
  }, [isOpen, trackingId]);

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm ${isAnimating ? 'animate-fadeIn' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="neural-modal-heading"
      style={{ overflow: 'hidden' }}
    >
      <div 
        ref={modalRef}
        className={`bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 w-full max-w-md relative overflow-hidden ${isAnimating ? 'animate-slideUp' : ''}`}
        style={{ maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          aria-label="Close"
        >
          <X size={20} />
        </button>
        
        {/* Modal header */}
        <div className="flex items-center mb-4 p-6 pb-0 flex-shrink-0" data-testid="neural-modal-header">
          <div className="p-2 bg-purple-500/20 rounded-full mr-3">
            <Brain className="h-6 w-6 text-purple-400" />
          </div>
          <h2 
            id="neural-modal-heading" 
            className="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent"
          >
            Explore Your Neural Advantage
          </h2>
        </div>
        
        {/* Modal body with proper scrolling */}
        <div className="flex-1 overflow-y-auto px-6" style={{ maxHeight: 'calc(90vh - 120px)' }}>
          <p className="text-gray-300 mb-6">
            Please select the primary service you're interested in and complete this form to discover how our neural solutions can transform your business operations.
          </p>

          <div className="mb-6 text-xs text-gray-300 p-3 border border-gray-700 rounded-lg bg-gray-800/30">
            <strong className="text-white">Note:</strong> Please select the primary service you're interested in below. If you select "Multiple Services," our specialists will contact you to create a personalized solution package aligned with your business goals and budget. Your selection helps us prepare the most relevant solutions for your needs.
          </div>
          
          {/* Enhanced Neural Advantage Form with built-in webhook integration */}
          <NeuralAdvantageForm
            formId={`${trackingId}-form`}
            formName="Neural Advantage Exploration"
            trackingSource={trackingId}
            fields={[
              {
                name: 'firstName',
                label: 'First Name',
                type: 'text',
                placeholder: 'Your first name',
                required: true
              },
              {
                name: 'lastName',
                label: 'Last Name',
                type: 'text',
                placeholder: 'Your last name',
                required: true
              },
              {
                name: 'email',
                label: 'Email Address',
                type: 'email',
                placeholder: 'your.email@example.com',
                required: true
              },
              {
                name: 'phoneNumber',
                label: 'Phone Number',
                type: 'tel',
                placeholder: '(123) 456-7890',
                required: true
              },
              {
                name: 'serviceType',
                label: 'Service Type',
                type: 'select',
                placeholder: 'Select a service type',
                required: true,
                options: [
                  { value: 'website', label: 'Website Design & Development', description: 'Custom websites built with advanced A.I Technology' },
                  { value: 'receptionist', label: 'A.I Receptionist Services', description: '24/7 automated customer support and call handling' },
                  { value: 'chatbot', label: 'A.I Chatbot Services', description: 'Intelligent 24/7 chatbot for your digital presence' },
                  { value: 'social', label: 'Social Media Marketing and Management', description: 'Strategic social media presence, marketing and management' },
                  { value: 'content', label: 'Content Creation & Copywriting', description: 'Engaging content that doesn\'t just garner attention but converts it' },
                  { value: 'email', label: 'Email Marketing Automation', description: 'Targeted email campaigns and nurtured strategic results' },
                  { value: 'multiple', label: 'Multiple Services (Custom Package)', description: 'Tailored combination of services' }
                ]
              },
              {
                name: 'additionalNotes',
                label: 'Additional Notes',
                type: 'textarea',
                placeholder: 'Any special requirements or comments',
                required: false
              }
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default NeuralAdvantageModal;