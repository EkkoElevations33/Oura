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
  Users,
  ChevronDown
} from 'lucide-react';
import { sendToWebhook } from '../utils/webhookService';
import { applyGlitchEffect } from '../utils/buttonGlitchEffect';
import AnimatedHeroBackground from '../components/AnimatedHeroBackground';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  employees: string;
  industry: string;
  urgency: string;
  problemsToSolve: string;
  hearAboutUs: string;
  additionalInfo: string;
  consent: boolean;
};

const ConsultationPage: React.FC = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    employees: '10-49',
    industry: '',
    serviceType: '',
    urgency: 'Interested',
    problemsToSolve: '',
    hearAboutUs: '',
    additionalInfo: '',
    consent: false
  });

  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  
  // Refs
  const formRef = useRef<HTMLFormElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const initialFocusRef = useRef<HTMLInputElement>(null);

  // Focus first field when page loads
  useEffect(() => {
    if (initialFocusRef.current) {
      setTimeout(() => {
        initialFocusRef.current?.focus();
      }, 100);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (serviceDropdownRef.current && !serviceDropdownRef.current.contains(event.target as Node)) {
        setIsServiceDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // First name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Please enter your first name';
    } else if (formData.firstName.length > 50) {
      newErrors.firstName = 'First name must be 50 characters or less';
    } else if (!/^[a-zA-Z\s\-']+$/.test(formData.firstName)) {
      newErrors.firstName = 'First name can only contain letters, spaces, hyphens, and apostrophes';
    }
    
    // Last name validation  
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Please enter your last name';
    } else if (formData.lastName.length > 50) {
      newErrors.lastName = 'Last name must be 50 characters or less';
    } else if (!/^[a-zA-Z\s\-']+$/.test(formData.lastName)) {
      newErrors.lastName = 'Last name can only contain letters, spaces, hyphens, and apostrophes';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    }
    
    if (!formData.company.trim()) {
      newErrors.company = 'Please enter your company name';
    }
    
    if (!formData.industry.trim()) {
      newErrors.industry = 'Please select your industry';
    }
    
    if (!formData.serviceType.trim()) {
      newErrors.serviceType = 'Please select a service type';
    }
    
    if (!formData.problemsToSolve.trim()) {
      newErrors.problemsToSolve = 'Please describe what problems you need solved';
    }
    
    if (!formData.consent) {
      newErrors.consent = 'You must agree to the terms';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    
    // Clear error for this field when changed
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle service type selection
  const handleServiceTypeSelect = (value: string, label: string) => {
    setFormData(prev => ({
      ...prev,
      serviceType: value
    }));
    setIsServiceDropdownOpen(false);
    
    // Clear error when selection is made
    if (errors.serviceType) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.serviceType;
        return newErrors;
      });
    }
  };

  // Service type options
  const serviceTypeOptions = [
    { value: "website", label: "Website Design & Development" },
    { value: "receptionist", label: "A.I Receptionist Services" },
    { value: "chatbot", label: "A.I Chatbot Services" },
    { value: "social", label: "Social Media Marketing and Management" },
    { value: "content", label: "Content Creation & Copywriting" },
    { value: "email", label: "Email Marketing Automation" },
    { value: "multiple", label: "Multiple Services (Custom Package)" }
  ];

  // Get selected option label
  const getSelectedLabel = () => {
    const selected = serviceTypeOptions.find(option => option.value === formData.serviceType);
    return selected ? selected.label : "Select a service type";
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Apply glitch effect to submit button
    if (submitButtonRef.current) {
      applyGlitchEffect(submitButtonRef.current);
    }
    
    try {
      // Prepare data for make.com webhook
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        employees: formData.employees,
        industry: formData.industry,
        serviceType: formData.serviceType,
        urgency: formData.urgency,
        message: formData.problemsToSolve,
        additionalInfo: formData.additionalInfo,
        hearAboutUs: formData.hearAboutUs,
        source: 'strategic_consultation_page',
        timestamp: new Date().toISOString(),
        discount_offered: "17.5%"
      };
      
      // Send to make.com webhook
      const WEBHOOK_URL = "https://hook.us2.make.com/7niqhapr53uhc0ajrrzi66x3rme5q18r";
      await sendToWebhook(WEBHOOK_URL, payload);
      
      // Show success state
      setIsSuccess(true);
      
      // Scroll to the top of the success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmissionError(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Cosmic Background */}
      <AnimatedHeroBackground 
        animationType="combined"
        colorScheme="purple"
        intensity="moderate" 
        speed="medium"
        interactive={true}
      />
      
      <div className="container mx-auto px-4 py-12 max-w-6xl relative z-10">
        {/* Back Button */}
        <a 
          href="/" 
          className="fixed top-5 left-5 flex items-center text-white bg-purple-600 hover:bg-purple-700 transition-colors px-6 py-3 rounded-md font-medium z-50"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Homepage
        </a>
        
        {isSuccess ? (
          /* Thank You / Success Message */
          <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-8 shadow-2xl animate-fadeUp">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle size={40} className="text-green-400" />
              </div>
              <h1 className="text-3xl font-bold mb-4 cosmic-gradient-text">Thank You for Scheduling a Consultation!</h1>
              <p className="text-xl text-gray-200 mb-6">
                Your request has been received and we're excited to help you achieve your strategic goals.
              </p>
              <div className="max-w-2xl mx-auto">
                <p className="text-gray-300 mb-8">
                  One of our strategic consultants will contact you within <span className="font-bold text-white">5 minutes</span> to 
                  discuss your needs in more detail and schedule your personalized session.
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 text-center transform transition-all duration-300 hover:border-purple-500/40 hover:translate-y-[-5px]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/20 to-indigo-600/20 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-bold text-white mb-2">Scheduling</h3>
                <p className="text-sm text-gray-300">We'll find a time that works best for your team</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 text-center transform transition-all duration-300 hover:border-purple-500/40 hover:translate-y-[-5px]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/20 to-indigo-600/20 flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-bold text-white mb-2">Strategy Session</h3>
                <p className="text-sm text-gray-300">Personalized solutions tailored to your business</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 text-center transform transition-all duration-300 hover:border-purple-500/40 hover:translate-y-[-5px]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/20 to-indigo-600/20 flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-bold text-white mb-2">Implementation</h3>
                <p className="text-sm text-gray-300">Rapid 4-hour deployment of your solution</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 p-6 rounded-lg border border-purple-500/20 mb-8">
              <div className="flex items-start">
                <div className="mr-4 p-2 bg-purple-500/20 rounded-full">
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Your Special Partner Discount</h4>
                  <p className="text-gray-300">
                    As a thank you for scheduling a consultation, we've reserved a special <span className="text-green-400 font-bold">17.5% discount</span> for your account. 
                    Our consultant will provide the details during your session.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button 
                onClick={() => navigate('/')}
                className="cosmic-btn text-lg px-10 py-4 cosmic-glow"
              >
                Return to Homepage
              </button>
              
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-purple-400" />
                  <span>5-minute response time</span>
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-1 text-purple-400" />
                  <span>Secure & confidential</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1 text-purple-400" />
                  <span>Dedicated consultant assigned</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Consultation Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-8 shadow-2xl">
                <h1 className="text-3xl font-bold mb-2 cosmic-gradient-text">Schedule Your Strategic Consultation</h1>
                <p className="text-xl text-gray-300 mb-8">
                  Let's discuss how our advanced solutions can transform your business
                </p>
                
                {submissionError && (
                  <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start">
                    <AlertCircle size={20} className="text-red-400 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-red-300">{submissionError}</p>
                  </div>
                )}
                
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information Section */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4 text-purple-200 flex items-center">
                      <UserCheck className="mr-2 h-5 w-5" />
                      Your Information
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* First Name */}
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-1">
                          First Name <span className="text-purple-400">*</span>
                        </label>
                        <input
                          ref={initialFocusRef}
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleChange}
                          maxLength={50}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.firstName ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          placeholder="Enter your first name"
                          aria-required="true"
                          aria-invalid={errors.firstName ? "true" : "false"}
                          aria-describedby={errors.firstName ? "firstName-error" : undefined}
                          autoCapitalize="words"
                          spellCheck="false"
                        />
                        {errors.firstName && (
                          <p id="firstName-error" className="mt-1 text-red-400 text-xs">{errors.firstName}</p>
                        )}
                      </div>
                      
                      {/* Last Name */}
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-1">
                          Last Name <span className="text-purple-400">*</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleChange}
                          maxLength={50}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.lastName ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          placeholder="Enter your last name"
                          aria-required="true"
                          aria-invalid={errors.lastName ? "true" : "false"}
                          aria-describedby={errors.lastName ? "lastName-error" : undefined}
                          autoCapitalize="words"
                          spellCheck="false"
                        />
                        {errors.lastName && (
                          <p id="lastName-error" className="mt-1 text-red-400 text-xs">{errors.lastName}</p>
                        )}
                      </div>
                      
                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                          Email Address <span className="text-purple-400">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.email ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          placeholder="Your email address"
                          aria-required="true"
                          aria-invalid={errors.email ? "true" : "false"}
                          aria-describedby={errors.email ? "email-error" : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1 text-red-400 text-xs">{errors.email}</p>
                        )}
                      </div>
                      
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                          Phone Number <span className="text-purple-400">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.phone ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          placeholder="Your phone number"
                          aria-required="true"
                          aria-invalid={errors.phone ? "true" : "false"}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="mt-1 text-red-400 text-xs">{errors.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Company Information Section */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4 text-purple-200 flex items-center">
                      <Rocket className="mr-2 h-5 w-5" />
                      Company Information
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Company Name */}
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-1">
                          Company Name <span className="text-purple-400">*</span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.company ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          placeholder="Your company name"
                          aria-required="true"
                          aria-invalid={errors.company ? "true" : "false"}
                          aria-describedby={errors.company ? "company-error" : undefined}
                        />
                        {errors.company && (
                          <p id="company-error" className="mt-1 text-red-400 text-xs">{errors.company}</p>
                        )}
                      </div>
                      
                      {/* Industry */}
                      <div>
                        <label htmlFor="industry" className="block text-sm font-medium text-gray-300 mb-1">
                          Industry <span className="text-purple-400">*</span>
                        </label>
                        <select
                          id="industry"
                          name="industry"
                          value={formData.industry}
                          onChange={handleChange}
                          className={`w-full p-3 rounded-lg bg-white/5 border ${
                            errors.industry ? 'border-red-500' : 'border-purple-500/30'
                          } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                          aria-required="true"
                          aria-invalid={errors.industry ? "true" : "false"}
                          aria-describedby={errors.industry ? "industry-error" : undefined}
                        >
                          <option value="">Select your industry</option>
                          <option value="Technology">Technology</option>
                          <option value="Finance">Finance & Banking</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Retail">Retail & E-commerce</option>
                          <option value="Manufacturing">Manufacturing</option>
                          <option value="Education">Education</option>
                          <option value="Professional Services">Professional Services</option>
                          <option value="Real Estate">Real Estate</option>
                          <option value="Hospitality">Hospitality</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.industry && (
                          <p id="industry-error" className="mt-1 text-red-400 text-xs">{errors.industry}</p>
                        )}
                      </div>
                      
                      {/* Company Size */}
                      <div>
                        <label htmlFor="employees" className="block text-sm font-medium text-gray-300 mb-1">
                          Company Size
                        </label>
                        <select
                          id="employees"
                          name="employees"
                          value={formData.employees}
                          onChange={handleChange}
                          className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white"
                        >
                          <option value="1-9">1-9 employees</option>
                          <option value="10-49">10-49 employees</option>
                          <option value="50-99">50-99 employees</option>
                          <option value="100-249">100-249 employees</option>
                          <option value="250-999">250-999 employees</option>
                          <option value="1000+">1000+ employees</option>
                        </select>
                      </div>
                      
                      {/* Urgency */}
                      <div>
                        <label htmlFor="urgency" className="block text-sm font-medium text-gray-300 mb-1">
                          Timeline
                        </label>
                        <select
                          id="urgency"
                          name="urgency"
                          value={formData.urgency}
                          onChange={handleChange}
                          className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white"
                        >
                          <option value="Urgent">Urgent - Need immediate solution</option>
                          <option value="Soon">Soon - Within 1-2 weeks</option>
                          <option value="Interested">Interested - Exploring options</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  {/* Consultation Details Section */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4 text-purple-200 flex items-center">
                      <Brain className="mr-2 h-5 w-5" />
                      Consultation Details
                    </h2>
                    
                    {/* Problems to Solve */}
                    <div className="mb-6">
                      <label htmlFor="problemsToSolve" className="block text-sm font-medium text-gray-300 mb-1">
                        What problems are you looking to solve? <span className="text-purple-400">*</span>
                      </label>
                      <textarea
                        id="problemsToSolve"
                        name="problemsToSolve"
                        rows={4}
                        value={formData.problemsToSolve}
                        onChange={handleChange}
                        className={`w-full p-3 rounded-lg bg-white/5 border ${
                          errors.problemsToSolve ? 'border-red-500' : 'border-purple-500/30'
                        } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white`}
                        placeholder="Describe the challenges your business is facing and what you hope to achieve"
                        aria-required="true"
                        aria-invalid={errors.problemsToSolve ? "true" : "false"}
                        aria-describedby={errors.problemsToSolve ? "problems-error" : undefined}
                      ></textarea>
                      {errors.problemsToSolve && (
                        <p id="problems-error" className="mt-1 text-red-400 text-xs">{errors.problemsToSolve}</p>
                      )}
                    </div>
                    
                    {/* Service Type */}
                    <div ref={serviceDropdownRef} className="relative">
                      <label htmlFor="serviceType" className="block text-sm font-medium text-gray-300 mb-1">
                        Service Type <span className="text-purple-400">*</span>
                      </label>
                      
                      {/* Custom Dropdown Button */}
                      <button
                        type="button"
                        onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                        className={`w-full p-3 rounded-lg bg-white/5 border ${
                          errors.serviceType ? 'border-red-500' : 'border-purple-500/30'
                        } focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white text-left flex items-center justify-between`}
                        aria-required="true"
                        aria-invalid={errors.serviceType ? "true" : "false"}
                        aria-describedby={errors.serviceType ? "serviceType-error" : undefined}
                        aria-expanded={isServiceDropdownOpen}
                        aria-haspopup="listbox"
                      >
                        <span className={formData.serviceType ? "text-white" : "text-gray-400"}>
                          {getSelectedLabel()}
                        </span>
                        <ChevronDown 
                          className={`w-5 h-5 text-purple-400 transition-transform duration-200 ${
                            isServiceDropdownOpen ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>

                      {/* Dropdown Menu */}
                      {isServiceDropdownOpen && (
                        <div className="absolute z-50 w-full mt-1 bg-background-dark/95 backdrop-blur-xl border border-purple-500/30 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-fadeIn">
                          <div className="py-1">
                            {serviceTypeOptions.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                onClick={() => handleServiceTypeSelect(option.value, option.label)}
                                className={`w-full px-4 py-3 text-left hover:bg-white/10 transition-colors ${
                                  formData.serviceType === option.value 
                                    ? 'bg-purple-500/20 text-white' 
                                    : 'text-gray-300'
                                }`}
                                role="option"
                                aria-selected={formData.serviceType === option.value}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {errors.serviceType && (
                        <p id="serviceType-error" className="mt-1 text-red-400 text-xs">{errors.serviceType}</p>
                      )}
                    </div>
                    
                    {/* Additional Information */}
                    <div className="mb-6">
                      <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-300 mb-1">
                        Additional Information
                      </label>
                      <textarea
                        id="additionalInfo"
                        name="additionalInfo"
                        rows={3}
                        value={formData.additionalInfo}
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white"
                        placeholder="Any other details that might help us prepare for your consultation"
                      ></textarea>
                    </div>
                    
                    {/* How Did You Hear About Us */}
                    <div className="mb-6">
                      <label htmlFor="hearAboutUs" className="block text-sm font-medium text-gray-300 mb-1">
                        How did you hear about us?
                      </label>
                      <select
                        id="hearAboutUs"
                        name="hearAboutUs"
                        value={formData.hearAboutUs}
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors text-white"
                      >
                        <option value="">Select an option</option>
                        <option value="Search Engine">Search Engine</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Referral">Referral from a colleague</option>
                        <option value="Online Advertisement">Online Advertisement</option>
                        <option value="Industry Event">Industry Event</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* Terms and Consent */}
                  <div className="mb-6">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="consent"
                          name="consent"
                          type="checkbox"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="h-4 w-4 rounded border-gray-700 text-purple-600 focus:ring-purple-500/20 bg-white/5"
                          aria-required="true"
                          aria-invalid={errors.consent ? "true" : "false"}
                          aria-describedby={errors.consent ? "consent-error" : undefined}
                        />
                      </div>
                      <div className="ml-3">
                        <label htmlFor="consent" className="text-sm text-gray-300 cursor-pointer">
                          I agree to receive communications from EkkoElevations. View our{" "}
                          <a href="#" className="text-purple-400 hover:text-purple-300 underline">
                            Privacy Policy
                          </a>
                          .
                        </label>
                        {errors.consent && (
                          <p id="consent-error" className="mt-1 text-red-400 text-xs">{errors.consent}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Submit Button */}
                  <div>
                    <button
                      ref={submitButtonRef}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full cosmic-btn cosmic-glow py-4 px-6 rounded-lg text-white font-medium flex items-center justify-center transition-all"
                      aria-label="Submit consultation request"
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Scheduling...
                        </>
                      ) : (
                        <>
                          Schedule Strategic Consultation
                          <Send className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </button>
                    
                    <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-purple-400" />
                        <span>5-minute response time</span>
                      </div>
                      <div className="flex items-center">
                        <Shield className="w-4 h-4 mr-1 text-purple-400" />
                        <span>Secure & confidential</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1 text-purple-400" />
                        <span>No obligation</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-8 space-y-6">
                {/* Benefits Card */}
                <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 shadow-xl">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-purple-500/20 rounded-full mr-3">
                      <Star className="h-5 w-5 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold">Consultation Benefits</h3>
                  </div>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="p-1 bg-purple-500/20 rounded-full mr-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <span className="text-gray-200">Personalized strategic assessment of your business needs</span>
                    </li>
                    <li className="flex items-start">
                      <div className="p-1 bg-purple-500/20 rounded-full mr-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <span className="text-gray-200">Custom solution recommendation from our AI experts</span>
                    </li>
                    <li className="flex items-start">
                      <div className="p-1 bg-purple-500/20 rounded-full mr-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <span className="text-gray-200">Exclusive 17.5% implementation discount</span>
                    </li>
                    <li className="flex items-start">
                      <div className="p-1 bg-purple-500/20 rounded-full mr-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <span className="text-gray-200">Accelerated 4-hour implementation timeline</span>
                    </li>
                    <li className="flex items-start">
                      <div className="p-1 bg-purple-500/20 rounded-full mr-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      </div>
                      <span className="text-gray-200">Priority access to our neural network ecosystem</span>
                    </li>
                  </ul>
                </div>
                
                {/* Award Badge */}
                <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-amber-500/30 p-5 shadow-xl">
                  <div className="flex items-center">
                    <div className="mr-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-600/20 to-yellow-500/20 flex items-center justify-center">
                        <Award className="h-7 w-7 text-yellow-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">#1 AI Platform 2025</h3>
                      <p className="text-sm text-gray-300">Recognized for excellence in strategic AI implementation</p>
                    </div>
                  </div>
                </div>
                
                {/* Stats Card */}
                <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 shadow-xl">
                  <h3 className="text-lg font-bold mb-4">Success Metrics</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300">ROI Achievement</span>
                        <span className="text-green-400 font-bold">385%</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '88%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300">Implementation Time</span>
                        <span className="text-green-400 font-bold">4 hours</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300">Client Satisfaction</span>
                        <span className="text-green-400 font-bold">96%</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '96%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultationPage;