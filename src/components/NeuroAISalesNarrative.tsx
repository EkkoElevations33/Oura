import React from 'react';
import { useModal } from '../context/ModalContext';
import { submitNeuralAdvantageForm } from '../utils/webhookService';

const NeuroAISalesNarrative: React.FC = () => {
  const { openTrialModal } = useModal();

  // Handle neural advantage button click
  const handleNeuralAdvantageClick = () => {
    // Capture form data
    const formData = {
      narrativeType: "Sales Narrative",
      timestamp: new Date().toISOString(),
      action: "Neural Sales Narrative Click",
      page: "Homepage",
      section: "Neural AI Sales Narrative"
    };
    
    // Send to webhook in parallel
    submitNeuralAdvantageForm(formData).catch(error => {
      console.error('Failed to send Neural Advantage webhook:', error);
      // Continue with form submission regardless of webhook status
    });
    
    // Proceed with original action
    openTrialModal();
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* The Transformative Outcomes section has been removed */}
    </div>
  );
};

export default NeuroAISalesNarrative;