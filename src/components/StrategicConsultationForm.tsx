import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle, 
  AlertCircle, 
  Calendar, 
  Rocket, 
  Brain, 
  Zap, 
  UserCheck, 
  Clock, 
  ArrowLeft, 
  Send,
  Shield,
  Star,
  Award,
  Users
} from 'lucide-react';
import { sendToWebhook } from '../utils/webhookService';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';
import AnimatedHeroBackground from './AnimatedHeroBackground';

interface StrategicConsultationFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const StrategicConsultationForm: React.FC<StrategicConsultationFormProps> = ({ isOpen, onClose }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    employees: '10-49',
    industry: '',
    urgency: 'Interested',
    problemsToSolve: '',
    hearAboutUs: '',
    additionalInfo: '',
    consent: false
  });
  
  const navigate = useNavigate();
  
  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [redirectCountdown, setRedirectCountdown] = useState(3);
  
  // Refs
  const formRef = useRef<HTMLFormElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const initialFocusRef = useRef<HTMLInputElement>(null);
  
  // Redirect to the new consultation page instead of showing the form
  useEffect(() => {
    if (isOpen) {
      navigate('/consultation');
      onClose();
    }
  }, [isOpen, navigate, onClose]);

  // Don't render anything as we're redirecting
  return null;
};

export default StrategicConsultationForm;