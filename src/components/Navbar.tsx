import React, { useEffect, useState } from 'react';
import { Rocket, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { useNavigate } from 'react-router-dom';
import CallToActionButton from './CallToActionButton';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: 'Bonus Features', href: '/features' },
  { label: 'Services', href: '#services' },
  { 
    label: 'Solutions',
    href: '#solutions',
    children: [
      { label: 'AI Chatbot', href: '#chatbot' },
      { label: 'Virtual Reception', href: '#reception' },
      { label: 'Website Creation', href: '#website' },
      { label: 'Bonus: AI Content Creation', href: '/features' },
      { label: 'Bonus: Social Media Marketing', href: '/features' },
      { label: 'Bonus: Email Marketing', href: '/features' },
      { label: 'Create your own Solution', href: '#pricing-section' }
    ]
  },
  { label: 'FAQ', href: '/faq' },
  { label: 'Pricing', href: '#bundle-section' }
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { openTrialModal } = useModal();
  const navigate = useNavigate();

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      // Find active section
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (href: string) => {
    if (href.startsWith('/')) {
      // Navigate to a separate page
      navigate(href);
      setIsMobileMenuOpen(false);
      setOpenDropdown(null);
      return;
    }
    
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        // Ensure the element is visible before scrolling
        if (element instanceof HTMLElement) {
          element.style.zIndex = "10";
          element.style.position = "relative";
        }
        
        // Smooth scroll to the element
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
      setIsMobileMenuOpen(false);
      setOpenDropdown(null);
    }
  };

  // Handle navigation to consultation page
  const handleConsultationClick = () => {
    navigate('/consultation');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background-dark/95 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          {/* Animated Rocket Logo */}
          <div className="flex-shrink-0">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="flex flex-col items-center text-white hover:text-purple-300 transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <div className="rocket-logo-container">
                  <Rocket className="h-7 w-7 text-purple-400 animated-rocket" />
                  <div className="rocket-exhaust-flame"></div>
                </div>
                <span className="text-xl font-bold font-space ml-2">Ekko</span>
              </div>
              <span className="text-sm font-medium font-space text-purple-300 -mt-1">ELEVATIONS</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <button
                    className="nav-link flex items-center space-x-1 cursor-pointer"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${
                      openDropdown === item.label ? 'rotate-180' : ''
                    }`} />
                  </button>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className={`nav-link cursor-pointer ${
                      activeSection === item.href.slice(1) || (item.href === '/features' && location.pathname === '/features')
                        ? 'text-purple-400' 
                        : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                )}

                {/* Dropdown Menu */}
                {item.children && (
                  <div className={`absolute top-full left-0 mt-2 w-48 rounded-lg bg-background-dark/95 backdrop-blur-md border border-purple-500/20 shadow-xl transition-all duration-200 ${
                    openDropdown === item.label 
                      ? 'opacity-100 translate-y-0 visible' 
                      : 'opacity-0 -translate-y-2 invisible'
                  }`}>
                    <div className="py-2">
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => scrollToSection(child.href)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-white transition-colors cursor-pointer"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Schedule Strategic Solution Button */}
            <button
              onClick={handleConsultationClick}
              className="px-4 py-2 rounded-lg border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white transition-colors duration-300 cursor-pointer"
            >
              Schedule Consultation
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-background-dark bg-opacity-95 z-40 flex flex-col items-center justify-center">
          <button className="absolute top-4 right-6 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
          <nav className="flex flex-col items-center space-y-6 text-lg">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="flex items-center justify-between w-full py-2 text-gray-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    </button>
                    <div className={`pl-4 space-y-2 transition-all duration-200 ${
                      openDropdown === item.label ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => scrollToSection(child.href)}
                          className="block w-full text-left py-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left py-2 transition-colors cursor-pointer ${
                      activeSection === item.href.slice(1) || (item.href === '/features' && location.pathname === '/features')
                        ? 'text-purple-400'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-4">
              <button 
                onClick={handleConsultationClick}
                className="w-full px-4 py-3 rounded-lg bg-purple-500 text-white flex items-center justify-center cursor-pointer"
              >
                Schedule Consultation
              </button>
              
              <CallToActionButton
                text="Talk with our 24/7 receptionist"
                phoneNumber="16614510575"
                variant="secondary"
                fullWidth={true}
                onClick={() => setIsMobileMenuOpen(false)}
              />
            </div>
          </nav>
        </div>
      )}
    </nav>
  );
};

export default Navbar;