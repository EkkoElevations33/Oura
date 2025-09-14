import React, { useState, useEffect, useRef } from 'react';
import { 
  Star, 
  CheckCircle, 
  ChevronRight, 
  MessageCircle, 
  Menu, 
  X, 
  ArrowUp, 
  Calendar, 
  Phone, 
  Clock, 
  Users, 
  Bot, 
  Globe, 
  File, 
  Headphones, 
  FileText, 
  Award,
  Target,
  PenTool,
  Settings
} from 'lucide-react';

const SaasLanding: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleHeadline, setVisibleHeadline] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  
  const headlines = [
    "Transform Your Business with AI-Powered Solutions",
    "Automate Customer Service and Boost Satisfaction",
    "Maximize Efficiency with Virtual Receptionist Services",
    "Scale Your Business Without Scaling Your Team",
    "Get Enterprise-Grade Support at a Fraction of the Cost"
  ];
  
  const headerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  
  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      
      // Show/hide scroll to top button
      setShowScrollTop(window.scrollY > 500);
      
      // Add sticky class to header
      if (headerRef.current) {
        if (window.scrollY > 100) {
          headerRef.current.classList.add('sticky-header');
        } else {
          headerRef.current.classList.remove('sticky-header');
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Rotate headlines
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleHeadline((prev) => (prev + 1) % headlines.length);
    }, 3500);
    
    return () => clearInterval(interval);
  }, [headlines.length]);
  
  // Scroll to section
  const scrollToSection = (sectionIndex: number) => {
    const section = sectionRefs.current[sectionIndex];
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 100,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };
  
  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  // Package data
  const packages = [
    {
      name: "Basic Website Package",
      price: "$999.99",
      priceDetail: "one-time fee",
      benefits: [
        "Modern responsive website",
        "Basic SEO optimization",
        "Contact form integration",
        "Google Analytics setup"
      ],
      popular: false,
      color: "from-blue-400 to-blue-600"
    },
    {
      name: "Website + AI Chatbot",
      price: "$1,499.99",
      priceDetail: "one-time + $49.99/mo",
      benefits: [
        "All Basic features",
        "AI-powered customer service",
        "24/7 automated responses",
        "Lead capture optimization"
      ],
      popular: false,
      color: "from-purple-400 to-purple-600"
    },
    {
      name: "Virtual Receptionist",
      price: "$299.99",
      priceDetail: "per month",
      benefits: [
        "Live chat support",
        "Appointment scheduling",
        "Call forwarding service",
        "Email handling & management"
      ],
      popular: true,
      color: "from-green-400 to-green-600"
    },
    {
      name: "Chatbot + Receptionist",
      price: "$399.99",
      priceDetail: "per month",
      benefits: [
        "AI chatbot features",
        "Live agent backup",
        "Priority support queue",
        "Customer data insights"
      ],
      popular: false,
      color: "from-pink-400 to-pink-600"
    },
    {
      name: "All-Inclusive",
      price: "$599.99",
      priceDetail: "per month",
      benefits: [
        "All features from other packages",
        "Priority support",
        "Monthly performance reports",
        "Dedicated account manager",
        "Custom integration options"
      ],
      popular: false,
      color: "from-amber-400 to-amber-600"
    }
  ];
  
  // Testimonials data
  const testimonials = [
    {
      quote: "Since implementing the AI chatbot, our response time has decreased by 78% and customer satisfaction is up by 34%. The ROI has been incredible.",
      author: "Jessica Miller",
      role: "Customer Success Manager",
      company: "Vertex Solutions",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "The virtual receptionist service has transformed our small business. We appear more professional to clients while saving thousands on staffing costs.",
      author: "Michael Johnson",
      role: "CEO",
      company: "Johnson & Partners",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "The all-inclusive package has been a game-changer for our startup. It's like having an entire customer service department at a fraction of the cost.",
      author: "Sarah Thompson",
      role: "Operations Director",
      company: "InnovateTech",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
    }
  ];
  
  // Client logos
  const clientLogos = [
    { name: "ACME Corp", industry: "Technology" },
    { name: "VERTEX", industry: "Healthcare" },
    { name: "PINNACLE", industry: "Finance" },
    { name: "HORIZON", industry: "Education" },
    { name: "QUANTUM", industry: "Retail" },
    { name: "NEBULA", industry: "Manufacturing" },
  ];
  
  // Features for comparison
  const comparisonFeatures = [
    {
      name: "Website Development",
      icon: Globe,
      packages: [true, true, false, false, true]
    },
    {
      name: "AI Chatbot",
      icon: Bot,
      packages: [false, true, false, true, true]
    },
    {
      name: "Live Chat Support",
      icon: MessageCircle,
      packages: [false, false, true, true, true]
    },
    {
      name: "Call Handling",
      icon: Phone,
      packages: [false, false, true, true, true]
    },
    {
      name: "Appointment Scheduling",
      icon: Calendar,
      packages: [false, false, true, true, true]
    },
    {
      name: "SEO Optimization",
      icon: Target,
      packages: [true, true, false, false, true]
    },
    {
      name: "24/7 Service",
      icon: Clock,
      packages: [false, true, false, true, true]
    },
    {
      name: "Analytics & Reporting",
      icon: FileText,
      packages: [false, false, false, false, true]
    },
    {
      name: "Custom Integrations",
      icon: Settings,
      packages: [false, false, false, false, true]
    }
  ];
  
  return (
    <div className="saas-landing min-h-screen text-white">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 h-1 bg-purple-500 z-50" style={{ width: `${scrollProgress}%` }}></div>
      
      {/* Sticky Header */}
      <header 
        ref={headerRef}
        className="py-4 px-6 transition-all duration-300 z-40 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div className="logo font-bold text-2xl text-white flex items-center">
              <Star className="mr-2 h-6 w-6 text-purple-400" />
              EkkoSaaS
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a onClick={() => scrollToSection(0)} className="nav-link">Features</a>
              <a onClick={() => scrollToSection(1)} className="nav-link">Packages</a>
              <a onClick={() => scrollToSection(2)} className="nav-link">Testimonials</a>
              <a onClick={() => scrollToSection(3)} className="nav-link">FAQ</a>
              <button 
                onClick={() => setIsComparisonOpen(true)}
                className="px-4 py-2 rounded-lg border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white transition-colors duration-300"
              >
                Compare Packages
              </button>
            </nav>
            
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-background-dark bg-opacity-95 z-40 flex flex-col items-center justify-center">
          <button className="absolute top-4 right-6" onClick={() => setIsMenuOpen(false)}>
            <X size={24} />
          </button>
          <nav className="flex flex-col items-center space-y-6 text-lg">
            <a onClick={() => scrollToSection(0)} className="nav-link">Features</a>
            <a onClick={() => scrollToSection(1)} className="nav-link">Packages</a>
            <a onClick={() => scrollToSection(2)} className="nav-link">Testimonials</a>
            <a onClick={() => scrollToSection(3)} className="nav-link">FAQ</a>
            <button 
              onClick={() => {
                setIsComparisonOpen(true);
                setIsMenuOpen(false);
              }}
              className="px-4 py-2 rounded-lg border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white transition-colors duration-300"
            >
              Compare Packages
            </button>
          </nav>
        </div>
      )}
      
      {/* Package Comparison Modal */}
      {isComparisonOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-background-dark rounded-xl border border-purple-500/30 w-full max-w-6xl max-h-[80vh] overflow-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Package Comparison</h3>
              <button onClick={() => setIsComparisonOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="py-4 px-2 text-left">Feature</th>
                    {packages.map((pkg, i) => (
                      <th key={i} className="py-4 px-2 text-center">
                        <div className="text-sm font-bold">{pkg.name}</div>
                        <div className="text-lg font-bold text-purple-400">{pkg.price}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, i) => (
                    <tr key={i} className="border-b border-gray-800">
                      <td className="py-4 px-2 flex items-center">
                        <feature.icon className="mr-2 h-5 w-5 text-purple-400" />
                        {feature.name}
                      </td>
                      {feature.packages.map((included, j) => (
                        <td key={j} className="py-4 px-2 text-center">
                          {included ? (
                            <CheckCircle className="mx-auto h-5 w-5 text-green-400" />
                          ) : (
                            <X className="mx-auto h-5 w-5 text-gray-500" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => {
                  scrollToSection(1);
                  setIsComparisonOpen(false);
                }}
                className="cosmic-btn cosmic-glow text-lg px-8 py-3"
              >
                Choose Your Package
                <ChevronRight className="inline-block ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <section className="hero-section min-h-[85vh] relative flex items-center overflow-hidden">
        <div className="hero-bg"></div>
        <div className="container mx-auto px-6 py-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="hero-content">
              <div className="headline-container mb-6 h-32 md:h-24">
                {headlines.map((headline, index) => (
                  <h1 
                    key={index}
                    className={`text-4xl md:text-5xl font-bold leading-tight headline-animation ${
                      index === visibleHeadline ? 'headline-visible' : 'headline-hidden'
                    }`}
                  >
                    {headline}
                  </h1>
                ))}
              </div>
              
              <p className="text-xl text-gray-300 mb-8 max-w-xl reveal-animation">
                Elevate your customer experience with our all-in-one solution for websites, AI chatbots, and virtual receptionists. Perfect for small businesses and entrepreneurs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="cosmic-btn text-lg group cosmic-glow px-8 py-4">
                  Start Your Free Trial
                  <ChevronRight className="inline-block ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="border border-purple-400/40 bg-transparent py-4 px-8 rounded-lg text-white hover:bg-white/5 transition-colors">
                  Schedule Demo
                </button>
              </div>
              
              <div className="mt-8 flex items-center text-gray-300">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>No credit card required</span>
                <span className="mx-4">•</span>
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>14-day free trial</span>
              </div>
            </div>
            
            <div className="hero-image reveal-animation">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="SaaS Platform Dashboard" 
                  className="rounded-xl shadow-2xl border border-purple-500/20"
                />
                
                <div className="absolute -top-4 -right-4 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full animate-pulse">
                  Live Demo
                </div>
                
                <div className="stats-card absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md rounded-lg p-4 border border-purple-500/30 shadow-xl">
                  <div className="text-sm text-gray-300">Average Response Time</div>
                  <div className="text-2xl font-bold">12 seconds</div>
                  <div className="text-sm text-green-400 flex items-center">
                    <span className="mr-1">↓ 78%</span> improvement
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 reveal-animation">
            <h2 className="text-4xl font-bold mb-4 cosmic-gradient-text">
              Modern Solutions for Modern Businesses
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Streamlined communication, automated customer service, and 24/7 availability without the enterprise price tag.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="feature-card reveal-animation" style={{animationDelay: "0.1s"}}>
              <div className="feature-icon-wrapper">
                <Globe className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">Professional Web Presence</h3>
              <p className="text-gray-300">Custom-designed responsive websites that look stunning on any device and drive conversions.</p>
            </div>
            
            <div className="feature-card reveal-animation" style={{animationDelay: "0.2s"}}>
              <div className="feature-icon-wrapper">
                <Bot className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Chatbots</h3>
              <p className="text-gray-300">Intelligent chatbots that answer customer questions 24/7, qualify leads, and schedule appointments.</p>
            </div>
            
            <div className="feature-card reveal-animation" style={{animationDelay: "0.3s"}}>
              <div className="feature-icon-wrapper">
                <Headphones className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">Virtual Receptionists</h3>
              <p className="text-gray-300">Professional human support agents who handle calls, chats, and administrative tasks.</p>
            </div>
            
            <div className="feature-card reveal-animation" style={{animationDelay: "0.4s"}}>
              <div className="feature-icon-wrapper">
                <Calendar className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">Seamless Scheduling</h3>
              <p className="text-gray-300">Automated appointment booking that syncs with your calendar and sends reminders.</p>
            </div>
            
            <div className="feature-card reveal-animation" style={{animationDelay: "0.5s"}}>
              <div className="feature-icon-wrapper">
                <Target className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">SEO Optimization</h3>
              <p className="text-gray-300">Strategic optimization that helps your business appear at the top of search results.</p>
            </div>
            
            <div className="feature-card reveal-animation" style={{animationDelay: "0.6s"}}>
              <div className="feature-icon-wrapper">
                <FileText className="feature-icon" />
              </div>
              <h3 className="text-xl font-bold mb-2">Detailed Analytics</h3>
              <p className="text-gray-300">Comprehensive reports that give you insights into customer behavior and service performance.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center reveal-animation">
            <button 
              onClick={() => scrollToSection(1)}
              className="cosmic-btn text-lg cosmic-btn-ripple"
            >
              Explore Package Options
              <ChevronRight className="inline-block ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-12 px-6 bg-purple-900/20">
        <div className="container mx-auto max-w-7xl reveal-animation">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="stat-card">
              <div className="text-4xl font-bold text-white">24/7</div>
              <div className="text-gray-300">Customer Support</div>
            </div>
            
            <div className="stat-card">
              <div className="text-4xl font-bold text-white">78%</div>
              <div className="text-gray-300">Faster Response Time</div>
            </div>
            
            <div className="stat-card">
              <div className="text-4xl font-bold text-white">3.2x</div>
              <div className="text-gray-300">More Conversions</div>
            </div>
            
            <div className="stat-card">
              <div className="text-4xl font-bold text-white">98%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Packages Section */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 reveal-animation">
            <h2 className="text-4xl font-bold mb-4 cosmic-gradient-text">
              Choose the Perfect Package for Your Business
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Flexible solutions that grow with your business. All packages include a 14-day free trial.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`package-card reveal-animation ${pkg.popular ? 'popular-package' : ''}`}
                style={{animationDelay: `${0.1 * index}s`}}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full transform rotate-3 z-10">
                    Most Popular
                  </div>
                )}
                
                <div className="p-6">
                  <div className={`package-header mb-4 bg-gradient-to-r ${pkg.color} rounded-lg p-4 text-white`}>
                    <h3 className="text-lg font-bold">{pkg.name}</h3>
                  </div>
                  
                  <div className="price-container mb-6">
                    <div className="text-3xl font-bold">{pkg.price}</div>
                    <div className="text-sm text-gray-400">{pkg.priceDetail}</div>
                  </div>
                  
                  <ul className="benefit-list mb-6">
                    {pkg.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center mb-3">
                        <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    pkg.popular 
                      ? 'bg-green-500 hover:bg-green-600 text-white' 
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}>
                    Get Started
                    <ChevronRight className="inline-block ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8 reveal-animation">
            <p className="text-gray-300 mb-4">
              Not sure which package is right for you? We'll help you choose.
            </p>
            <button 
              onClick={() => setIsComparisonOpen(true)}
              className="cosmic-btn-secondary"
            >
              Compare All Features
            </button>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section 
        ref={el => sectionRefs.current[2] = el} 
        className="py-20 px-6 bg-background-light/10"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 reveal-animation">
            <h2 className="text-4xl font-bold mb-4 cosmic-gradient-text">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Businesses like yours are already seeing impressive results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="testimonial-card reveal-animation"
                style={{animationDelay: `${0.1 * index}s`}}
              >
                <div className="mb-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-200 italic mb-6 relative">
                  <span className="absolute -top-2 -left-2 text-4xl text-purple-400/30">"</span>
                  {testimonial.quote}
                  <span className="absolute -bottom-4 -right-2 text-4xl text-purple-400/30">"</span>
                </p>
                
                <div className="flex items-center">
                  {testimonial.image && (
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full mr-4 object-cover" 
                    />
                  )}
                  <div>
                    <p className="font-semibold text-white">{testimonial.author}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="client-logos reveal-animation">
            <p className="text-center text-gray-400 mb-8">Trusted by companies like:</p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {clientLogos.map((logo, index) => (
                <div key={index} className="flex items-center justify-center bg-white/5 rounded-lg h-16 border border-white/10 hover:border-purple-400/30 transition-all duration-300">
                  <span className="text-lg font-bold tracking-wider text-white/80">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section 
        ref={el => sectionRefs.current[3] = el}
        className="py-20 px-6"
      >
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16 reveal-animation">
            <h2 className="text-4xl font-bold mb-4 cosmic-gradient-text">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300">
              Got questions? We've got answers.
            </p>
          </div>
          
          <div className="space-y-6 reveal-animation">
            <FaqItem 
              question="How long does it take to set up my website and chatbot?" 
              answer="Our streamlined process gets your website live in as little as 7 days. AI chatbots require 2-3 days for training and integration. Virtual receptionist services can begin within 24 hours of signup." 
            />
            
            <FaqItem 
              question="Do I need technical skills to manage these services?" 
              answer="Not at all! Our interfaces are designed for non-technical users. You'll get a simple dashboard to make content updates, view analytics, and manage your services—no coding required." 
            />
            
            <FaqItem 
              question="How does the AI chatbot learn about my business?" 
              answer="During onboarding, we'll collect your FAQs, service details, and common customer questions. The AI uses this information along with ongoing conversations to continuously improve responses." 
            />
            
            <FaqItem 
              question="Can I upgrade or downgrade my package later?" 
              answer="Absolutely! You can upgrade at any time, and the changes take effect immediately. Downgrades take effect at the start of your next billing cycle." 
            />
            
            <FaqItem 
              question="What hours do the virtual receptionists work?" 
              answer="Our virtual receptionists are available during standard business hours (9am-5pm in your time zone), with extended hours available in the All-Inclusive package." 
            />
            
            <FaqItem 
              question="Is there a long-term contract?" 
              answer="No long-term contracts. Services are month-to-month, and you can cancel anytime. Website development includes a one-time fee with optional maintenance packages." 
            />
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/30 to-indigo-900/30">
        <div className="container mx-auto max-w-4xl text-center reveal-animation">
          <h2 className="text-4xl font-bold mb-6 cosmic-gradient-text">
            Ready to Transform Your Customer Experience?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already using our solutions to grow faster and serve customers better.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button className="cosmic-btn text-xl cosmic-glow">
              Start Your Free Trial
              <ChevronRight className="inline-block ml-2 h-5 w-5" />
            </button>
            <button className="border border-purple-400/40 bg-transparent py-4 px-8 rounded-lg text-white hover:bg-white/5 transition-colors">
              Schedule Demo
            </button>
          </div>
          
          <div className="flex justify-center items-center text-gray-300">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>No credit card required</span>
            <span className="mx-4">•</span>
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>14-day free trial</span>
            <span className="mx-4">•</span>
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>Cancel anytime</span>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-6 bg-background-dark/80">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="font-bold text-2xl text-white flex items-center mb-4">
                <Star className="mr-2 h-6 w-6 text-purple-400" />
                EkkoSaaS
              </div>
              <p className="text-gray-400 mb-4">
                Modernize your customer experience with AI-powered solutions and virtual staff.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Products</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Website Development</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">AI Chatbots</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Virtual Receptionists</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Appointment Scheduling</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Analytics & Reporting</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">API Reference</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 EkkoSaaS. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-30">
        <button className="floating-cta cosmic-btn cosmic-glow p-4 rounded-full shadow-lg">
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <div 
          className="fixed bottom-6 left-6 z-30 cursor-pointer bg-purple-500 p-3 rounded-full shadow-lg opacity-75 hover:opacity-100 transition-all duration-300"
          onClick={scrollToTop}
        >
          <ArrowUp className="h-5 w-5" />
        </div>
      )}
      
      {/* Live Chat Widget (simplified) */}
      <div className="fixed bottom-0 right-0 mr-4 mb-4 w-80 z-20 pointer-events-none opacity-0">
        <div className="bg-white rounded-t-lg shadow-xl overflow-hidden">
          <div className="bg-purple-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-bold">Live Chat</h3>
            <X className="cursor-pointer h-5 w-5" />
          </div>
          <div className="bg-gray-100 h-64 p-4"></div>
          <div className="bg-white p-3 border-t border-gray-200">
            <div className="bg-gray-100 rounded-full px-4 py-2 text-gray-400">
              Type your message...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// FAQ Item Component
const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-gray-800 pb-4">
      <button 
        className="flex justify-between items-center w-full text-left py-4 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold">{question}</h3>
        <div className={`transform transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
          <ChevronRight className="h-5 w-5" />
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="pb-4 text-gray-300">{answer}</p>
      </div>
    </div>
  );
};

export default SaasLanding;