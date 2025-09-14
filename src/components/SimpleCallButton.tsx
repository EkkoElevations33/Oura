import React from 'react';
import { Phone } from 'lucide-react';

interface SimpleCallButtonProps {
  phoneNumber: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const SimpleCallButton: React.FC<SimpleCallButtonProps> = ({
  phoneNumber,
  position = "bottom-left"
}) => {
  // Format phone number for tel: protocol (remove any non-digit characters)
  const formattedPhoneNumber = phoneNumber.replace(/\D/g, '');
  
  // Get position classes based on the position prop
  const getPositionClasses = () => {
    switch(position) {
      case 'bottom-right': return 'bottom-8 right-8';
      case 'top-right': return 'top-8 right-8';
      case 'top-left': return 'top-8 left-8';
      default: return 'bottom-8 left-8';
    }
  };
  
  return (
    <a
      href={`tel:+${formattedPhoneNumber}`}
      className={`fixed ${getPositionClasses()} z-50 w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-lg hover:bg-purple-700 transition-all duration-300 cosmic-glow`}
      aria-label="Call reception desk"
      role="button"
      style={{ touchAction: 'manipulation' }}
    >
      <Phone size={32} />
    </a>
  );
};

export default SimpleCallButton;