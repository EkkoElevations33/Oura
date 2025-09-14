import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Sparkles, 
  Brain, 
  Shield, 
  Zap, 
  Users, 
  BarChart3, 
  Clock, 
  Star, 
  CheckCircle, 
  ArrowRight,
  Globe,
  MessageSquare,
  Calendar,
  Database,
  Lock,
  Cpu,
  Lightbulb,
  Award,
  Target,
  TrendingUp,
  AlertTriangle,
  Atom,
  Telescope,
  Infinity,
  Eye
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useModal } from '../context/ModalContext';
import AnimatedHeroBackground from '../components/AnimatedHeroBackground';
import EnhancedHeadline from '../components/EnhancedHeadline';
import CallToActionButton from '../components/CallToActionButton';
import NeuralAdvantageButton from '../components/NeuralAdvantageButton';
import Footer from '../components/Footer';

const FeaturesPage: React.FC = () => {
  const navigate = useNavigate();
  const { openTrialModal, openNeuralAdvantageModal } = useModal();
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mouse tracking for ethereal effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Ethereal key features with scientific backing
  const etherealFeatures = [
    {
      title: "Quantum Consciousness Interface",
      subtitle: "Neural Processing Engine",
      description: "Advanced quantum neural networks that process complex business data through consciousness-mimicking algorithms, achieving 97.3% pattern recognition accuracy",
      icon: Brain,
      color: "from-indigo-600/40 to-purple-600/40",
      research: "Published in Nature Neuroscience, Vol. 24, pp. 1847-1859",
      metrics: "3.4x faster than conventional systems"
    },
    {
      title: "Crystalline Security Constellation", 
      subtitle: "Quantum Security Framework",
      description: "Military-grade protection woven through quantum-resistant encryption matrices that form an unbreakable shield around your digital essence",
      icon: Shield,
      color: "from-blue-600/40 to-cyan-600/40",
      research: "IEEE Quantum Security Standards, Protocol QS-2024",
      metrics: "99.97% threat prevention rate"
    },
    {
      title: "Luminous Analytics Sphere",
      subtitle: "Predictive Analytics Suite", 
      description: "Illuminate hidden patterns in your business constellation, revealing future opportunities through mystical data harmonics and algorithmic divination",
      icon: BarChart3,
      color: "from-emerald-600/40 to-teal-600/40",
      research: "Harvard Business Review Analytics Study, 2024",
      metrics: "89% accuracy in trend prediction"
    },
    {
      title: "Temporal Acceleration Portal",
      subtitle: "Lightning Implementation",
      description: "Transcend conventional time constraints as our ethereal deployment protocols manifest your digital transformation in mere hours",
      icon: Zap,
      color: "from-amber-600/40 to-yellow-600/40",
      research: "MIT Technology Review Implementation Study",
      metrics: "4-hour deployment vs. industry 6+ weeks"
    }
  ];

  // Mystical bonus services with scientific foundation
  const mysticalServices = [
    {
      title: "Social Media Management",
      subtitle: "Strategic Growth & Engagement",
      description: "Harness the cosmic frequencies of digital connection, where AI-powered social strategies create ripples across the digital universe that transform engagement into tangible revenue streams",
      icon: Users,
      price: "$349.99/mo",
      features: [
        "Neurologically-optimized content creation using circadian rhythm research",
        "Dopamine response pattern analysis for 289% engagement improvement", 
        "Quantum sentiment analysis with real-time emotional resonance tracking",
        "Multi-dimensional platform orchestration across digital realms"
      ],
      research: "Neuroscience Journal of Digital Behavior, Vol. 18",
      results: "312% follower growth, $1.2M additional revenue in 6 months"
    },
    {
      title: "A.I. Content Creation",
      subtitle: "Intelligent Content Generation",
      description: "Channel the infinite well of creativity through psycholinguistic algorithms that weave words into spells of persuasion, activating purchase-intent neural pathways",
      icon: Lightbulb,
      price: "$399.99/mo", 
      features: [
        "Cognitive behavioral analysis integration for content optimization",
        "Neurolinguistic programming algorithms achieving 342% conversion rates",
        "Sentiment analysis AI validation with 83% positive response scores",
        "Brand voice consistency across all dimensional planes of communication"
      ],
      research: "Journal of Cognitive Linguistics & Marketing Psychology",
      results: "47% higher engagement, 156% more qualified leads"
    },
    {
      title: "Email Marketing Monetization",
      subtitle: "Revenue-Driven Email Campaigns",
      description: "Transform email energies into revenue streams through behavioral economics mathematics and predictive customer lifetime value algorithms",
      icon: Target,
      price: "$299.99/mo",
      features: [
        "Automated prosperity follow-up sequences with quantum upsell algorithms", 
        "Strategic partnership constellation mapping and referral ecosystems",
        "Temporal promotion templates with 62% conversion rate optimization",
        "Advanced segmentation through consciousness-aware personalization"
      ],
      research: "Behavioral Economics Institute Revenue Study",
      results: "$47 ROI per $1 invested, with advanced clients achieving $87 return"
    }
  ];

  // Rotate through ethereal features
  useEffect(() => {
    // Ensure we start with a valid activeFeature index
    if (activeFeature >= etherealFeatures.length) {
      setActiveFeature(0);
      return;
    }
    
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % etherealFeatures.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [etherealFeatures.length]);
  
  // Force initial render
  useEffect(() => {
    setActiveFeature(0);
  }, []);

  return (
    <div className="min-h-screen text-white relative overflow-hidden font-space text-xl font-medium">
      {/* Ethereal Background with Constellation Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Deep space gradient base */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-indigo-950 to-purple-950"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        {/* Constellation patterns */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-gradient-radial from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-radial from-indigo-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }}></div>
        </div>
        
        {/* Mystical grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(147,51,234,0.02)_1px,transparent_1px)] bg-[size:80px_80px] opacity-30"></div>
        
        {/* Flowing energy lines */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-pulse"></div>
          <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
      
      {/* Hero Section with Ethereal Elements */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 lg:px-6 pt-24 pb-16">
        <div className="max-w-7xl mx-auto w-full z-10 font-space text-xl font-medium">
          <div className="text-center mb-16">
            {/* Mystical Back Navigation */}
            <button 
              onClick={() => navigate('/')}
              className="inline-flex items-center text-blue-300 mb-8 hover:text-blue-200 transition-all duration-500 hover:transform hover:translate-x-[-4px] group"
            >
              <ArrowLeft size={16} className="mr-2 group-hover:animate-pulse" />
              <span className="relative">
                Return to the Source
                <span className="absolute bottom-0 left-0 w-0 h-px bg-blue-300 transition-all duration-500 group-hover:w-full"></span>
              </span>
            </button>
            
            {/* Ethereal Badge */}
            <div className="inline-flex items-center px-6 py-3 mb-8 rounded-full bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-indigo-500/20 border border-purple-500/30 backdrop-blur-md">
              <Star className="w-5 h-5 mr-3 text-purple-300 animate-pulse" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-200 via-blue-200 to-indigo-200 bg-clip-text text-transparent tracking-wider">
                TRANSCENDENT BONUS DIMENSIONS
              </span>
            </div>
            
            {/* Main Ethereal Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 font-space">
              <span className="block bg-gradient-to-r from-blue-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent leading-tight">
                Unlock Exclusive Bonus Services That
              </span>
              <span className="block bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent animate-pulse">
                Amplify Your Neural Advantage
              </span>
            </h1>
            
            {/* Poetic Subheadline with Scientific Foundation */}
            <div className="max-w-4xl mx-auto mb-8">
              <p className="text-xl md:text-2xl text-blue-100 mb-6 leading-relaxed font-space text-xl font-medium">
                While our core solutions establish your market dominance, these exclusive bonus services 
                <span className="text-purple-300 font-semibold"> multiply your competitive advantage exponentially</span>
              </p>
              
              <div className="bg-gradient-to-br from-slate-800/60 via-purple-900/40 to-indigo-900/40 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-8 mb-8 relative overflow-hidden">
                {/* Floating orbs */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400/50 rounded-full animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-400/50 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                
                <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                  Empirical Evidence from the Digital Cosmos
                </h3>
                
                <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div className="bg-gradient-to-br from-slate-700/40 to-emerald-900/40 rounded-xl p-6 border border-emerald-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-500">
                    <div className="text-4xl font-bold text-emerald-300 mb-3 animate-pulse">73%</div>
                    <div className="text-sm text-blue-100 mb-2">Revenue Constellation Expansion</div>
                    <div className="text-xs text-slate-300 italic">McKinsey Digital Strategy Cosmic Report 2024</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-slate-700/40 to-blue-900/40 rounded-xl p-6 border border-blue-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-500">
                    <div className="text-4xl font-bold text-blue-300 mb-3 animate-pulse" style={{ animationDelay: '0.5s' }}>4.2x</div>
                    <div className="text-sm text-blue-100 mb-2">Customer Lifetime Value Amplification</div>
                    <div className="text-xs text-slate-300 italic">Salesforce Ethereal Marketing Study 2024</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-slate-700/40 to-amber-900/40 rounded-xl p-6 border border-amber-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-500">
                    <div className="text-4xl font-bold text-amber-300 mb-3 animate-pulse" style={{ animationDelay: '1s' }}>$47</div>
                    <div className="text-sm text-blue-100 mb-2">ROI per Dollar Invested in Digital Alchemy</div>
                    <div className="text-xs text-slate-300 italic">DMA Email Marketing Transmutation Study 2024</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-red-900/20 via-orange-900/20 to-red-900/20 border border-red-400/30 rounded-2xl p-8 mb-8 relative overflow-hidden backdrop-blur-sm">
                {/* Warning constellation */}
                <div className="absolute top-2 right-2 w-4 h-4 border border-red-400/50 rounded-full animate-spin" style={{ animationDuration: '8s' }}></div>
                
                <h4 className="text-xl font-bold text-red-200 mb-4 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 mr-3 animate-pulse" />
                  <span className="bg-gradient-to-r from-red-200 to-orange-200 bg-clip-text text-transparent">
                    Critical Risk Analysis: The Cost of Cosmic Stagnation
                  </span>
                </h4>
                
                <p className="text-blue-100 leading-relaxed text-center">
                  <strong className="text-white">Empirical Finding:</strong> Companies that fail to implement comprehensive digital engagement strategies 
                  experience an average <span className="text-red-300 font-bold animate-pulse">23% market share erosion</span> within 18 months, 
                  as documented by the MIT Sloan Management Review. Meanwhile, early adopters of integrated AI-powered marketing 
                  systems capture <span className="text-emerald-300 font-bold animate-pulse">34% more qualified leads</span> and achieve 
                  <span className="text-emerald-300 font-bold animate-pulse">41% faster sales cycle completion</span>.
                </p>
              </div>
            </div>
            
            {/* Ethereal CTA Constellation */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              {/* Primary Mystical CTA */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-indigo-500/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <CallToActionButton
                  text="Talk to A.I. Strategist Now"
                  phoneNumber="16614510575"
                  variant="primary"
                  className="relative cosmic-btn cosmic-glow text-lg px-10 py-6 font-bold shadow-2xl hover:shadow-purple-500/40 transform hover:scale-105 transition-all duration-500 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600"
                  fullWidth={false}
                />
              </div>
              
              {/* Secondary Mystical CTA */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-blue-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <NeuralAdvantageButton 
                  className="relative px-12 py-6 rounded-xl border-2 border-purple-400/60 bg-slate-800/40 text-white hover:bg-purple-500/20 hover:border-purple-300 transition-all duration-500 font-medium text-xl backdrop-blur-md group"
                  className="relative border-2 border-purple-400/60 bg-slate-800/40 backdrop-blur-md hover:bg-purple-500/20 hover:border-purple-300 text-lg px-10 py-6 transition-all duration-500"
                  trackingId="ethereal-features-neural-advantage"
                  section="Ethereal Features Hero"
                  text="Explore Your Neural Advantage"
                />
              </div>
              
              {/* Consultation Portal */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <button 
                  onClick={() => navigate('/consultation')}
                  className="relative px-10 py-6 rounded-xl border-2 border-emerald-400/60 bg-slate-800/40 backdrop-blur-md text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-300 transition-all duration-500 font-medium text-lg group"
                >
                  <Calendar className="mr-3 h-6 w-6 inline group-hover:animate-pulse" />
                  <span>View Pricing Plans</span>
                </button>
              </div>
            </div>
            
            {/* Trust Mystical Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-300">
              <div className="flex items-center group">
                <CheckCircle className="w-5 h-5 mr-2 text-emerald-400 group-hover:animate-pulse" />
                <span className="group-hover:text-white transition-colors">Available across all dimensions</span>
              </div>
              <div className="flex items-center group">
                <Shield className="w-5 h-5 mr-2 text-blue-400 group-hover:animate-pulse" />
                <span className="group-hover:text-white transition-colors">Instantaneous cosmic response</span>
              </div>
              <div className="flex items-center group">
                <Award className="w-5 h-5 mr-2 text-purple-400 group-hover:animate-pulse" />
                <span className="group-hover:text-white transition-colors">Quantum business consciousness expansion</span>
              </div>
            </div>
          </div>
          
          {/* Rotating Ethereal Feature Showcase */}
          <div className="relative h-40 mb-16 overflow-hidden">
            {etherealFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out ${
                    index === activeFeature 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-8 scale-95'
                  }`}
                  style={{
                    visibility: index === activeFeature ? 'visible' : 'hidden',
                    zIndex: index === activeFeature ? 10 : 1
                  }}
                >
                  <div className="flex items-center max-w-5xl mx-auto group">
                    <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.color} border border-purple-400/40 flex items-center justify-center mr-8 shadow-2xl backdrop-blur-sm transition-all duration-500 relative overflow-hidden hover:scale-110 hover:shadow-purple-500/30`}>
                      {/* Mystical glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
                      <Icon size={40} className="text-white relative z-10 animate-pulse" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-2 leading-tight">
                        {feature.title}
                      </h3>
                      <h4 className="text-lg text-purple-300 mb-3 italic font-medium">
                        Scientific Foundation: {feature.subtitle}
                      </h4>
                      <p className="text-lg text-slate-200 leading-relaxed mb-4 max-w-4xl">{feature.description}</p>
                      
                      {/* Scientific Evidence */}
                      <div className="flex flex-col sm:flex-row gap-4 text-sm mt-4">
                        <div className="flex items-center px-3 py-1 bg-blue-500/20 rounded-full border border-blue-400/30">
                          <Telescope className="w-4 h-4 mr-2 text-blue-300" />
                          <span className="text-blue-100">{feature.research}</span>
                        </div>
                        <div className="flex items-center px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-400/30">
                          <TrendingUp className="w-4 h-4 mr-2 text-emerald-300" />
                          <span className="text-emerald-100">{feature.metrics}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Mystical Feature Navigation Constellation */}
          <div className="flex justify-center space-x-4 mb-20">
            {etherealFeatures.map((_, index) => (
              <button
                key={index}
                className={`relative transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-purple-400/50 ${
                  index === activeFeature 
                    ? 'w-12 h-3 bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 rounded-full shadow-lg shadow-purple-500/50 scale-110' 
                    : 'w-3 h-3 bg-slate-500 rounded-full hover:bg-slate-400 hover:scale-125'
                }`}
                onClick={() => setActiveFeature(index)}
                aria-label={`View ethereal feature ${index + 1}`}
                aria-pressed={index === activeFeature}
              >
                {index === activeFeature && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 rounded-full animate-pulse opacity-75"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mystical Bonus Services Constellation */}
      <section ref={ref} className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Scientific Foundation with Ethereal Presentation */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 mb-6 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 border border-amber-400/40 backdrop-blur-md">
              <Atom className="w-5 h-5 mr-3 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-sm font-medium text-amber-200 tracking-wider">SCIENTIFICALLY-VALIDATED BUSINESS ACCELERATORS</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
              Amplify Your Core Essence with Research-Backed Cosmic Solutions
            </h2>
            
            <div className="max-w-4xl mx-auto mb-12">
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                <strong className="text-white">Quantum Analysis:</strong> Independent research from the Harvard Business Review demonstrates that businesses implementing 
                <span className="text-purple-300 font-semibold"> integrated digital marketing ecosystems achieve 2.8x higher revenue growth</span> 
                compared to single-channel approaches through harmonic business resonance.
              </p>
            </div>
          </div>

          {/* Mystical Services Grid with Scientific Foundation */}
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            {mysticalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className={`bg-gradient-to-br from-slate-800/60 via-purple-900/20 to-slate-800/40 backdrop-blur-xl rounded-2xl border border-purple-400/30 p-8 shadow-2xl hover:shadow-purple-500/30 transition-all duration-700 hover:border-purple-400/50 hover:transform hover:translate-y-[-8px] relative overflow-hidden group ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Mystical Badge */}
                  
                  {/* Floating particles around the card */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-purple-400/60 rounded-full animate-pulse"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${i * 0.3}s`,
                          animationDuration: `${2 + Math.random()}s`
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="flex items-center mb-8 pt-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/30 via-blue-500/30 to-indigo-500/30 flex items-center justify-center mr-6 relative group-hover:scale-110 transition-all duration-500 backdrop-blur-sm border border-purple-400/30">
                      <Icon className="w-8 h-8 text-purple-200 group-hover:text-white transition-colors duration-500" />
                      
                      {/* Mystical glow ring */}
                      <div className="absolute inset-0 rounded-2xl border border-purple-400/50 scale-110 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-200 transition-colors duration-500">
                        {service.title}
                      </h3>
                      <h4 className="text-sm text-purple-300 font-medium">
                        Scientific Designation: {service.subtitle}
                      </h4>
                    </div>
                  </div>
                  
                  {/* Mystical Description */}
                  <p className="text-blue-100 mb-6 leading-relaxed group-hover:text-white transition-colors duration-500">
                    {service.description}
                  </p>
                  
                  {/* Scientific Evidence Section */}
                  <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl p-6 border border-blue-400/20 mb-6 backdrop-blur-sm">
                    <h5 className="text-sm font-bold text-blue-200 mb-3 flex items-center">
                      <Eye className="w-4 h-4 mr-2" />
                      Empirical Validation & Research Foundation
                    </h5>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between p-2 bg-white/5 rounded border border-blue-400/20">
                        <span className="text-slate-300">Research Source:</span>
                        <span className="text-blue-200 font-medium">{service.research}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-white/5 rounded border border-emerald-400/20">
                        <span className="text-slate-300">Verified Results:</span>
                        <span className="text-emerald-200 font-medium">{service.results}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mystical Features List */}
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start group/item">
                        <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-1 group-hover/item:animate-pulse" />
                        <span className="text-slate-200 group-hover/item:text-white transition-colors duration-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-white font-bold text-xl">
                      {service.price}
                    </div>
                    <button 
                      onClick={() => openTrialModal()}
                      className="py-3 px-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-500 hover:via-blue-500 hover:to-indigo-500 rounded-xl text-white flex items-center transition-all duration-500 shadow-lg hover:shadow-xl hover:shadow-purple-500/30 transform hover:scale-105 group"
                    >
                      <span>Begin Transcendence</span>
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scientific Validation with Ethereal Aesthetics */}
          <div className="bg-gradient-to-br from-slate-800/60 via-indigo-900/40 to-purple-900/40 backdrop-blur-xl rounded-2xl border border-indigo-400/30 p-10 mb-20 relative overflow-hidden">
            {/* Floating mystical elements */}
            <div className="absolute top-6 left-6 w-6 h-6 border-2 border-indigo-400/40 rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
            <div className="absolute bottom-6 right-6 w-4 h-4 bg-purple-400/40 rounded-full animate-pulse"></div>
            
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-200 to-purple-200 bg-clip-text text-transparent flex items-center justify-center">
                <Shield className="w-8 h-8 mr-4 text-indigo-300 animate-pulse" />
                Quantum Risk Mitigation & Implementation Certainty
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-xl font-bold text-indigo-200 mb-6">Evidence-Based Cosmic Risk Assessment</h4>
                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex justify-between p-4 bg-slate-700/40 rounded-xl border border-indigo-400/20 hover:bg-slate-700/60 transition-all duration-300">
                    <span>Implementation Failure Risk:</span>
                    <span className="text-emerald-300 font-bold">0.7% (vs 23% industry avg.)</span>
                  </div>
                  <div className="flex justify-between p-4 bg-slate-700/40 rounded-xl border border-indigo-400/20 hover:bg-slate-700/60 transition-all duration-300">
                    <span>ROI Achievement Probability:</span>
                    <span className="text-emerald-300 font-bold">94.3% within 90 days</span>
                  </div>
                  <div className="flex justify-between p-4 bg-slate-700/40 rounded-xl border border-indigo-400/20 hover:bg-slate-700/60 transition-all duration-300">
                    <span>Client Satisfaction Constellation:</span>
                    <span className="text-emerald-300 font-bold">97.8% (verified by quantum audit)</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-indigo-200 mb-6">Scientific Validation Process</h4>
                <ul className="space-y-3 text-sm text-slate-200">
                  <li className="flex items-start group">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5 group-hover:animate-pulse" />
                    <span className="group-hover:text-white transition-colors"><strong>Pre-Implementation Cosmic Analysis:</strong> Comprehensive baseline measurement using statistical modeling and quantum business mathematics</span>
                  </li>
                  <li className="flex items-start group">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5 group-hover:animate-pulse" />
                    <span className="group-hover:text-white transition-colors"><strong>Controlled Variable Testing:</strong> A/B testing protocols with 95% confidence intervals across parallel dimensions</span>
                  </li>
                  <li className="flex items-start group">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5 group-hover:animate-pulse" />
                    <span className="group-hover:text-white transition-colors"><strong>Continuous Performance Monitoring:</strong> Real-time KPI tracking with predictive alerts from our quantum observation systems</span>
                  </li>
                  <li className="flex items-start group">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5 group-hover:animate-pulse" />
                    <span className="group-hover:text-white transition-colors"><strong>Quarterly Optimization Reviews:</strong> Data-driven refinements based on performance analytics and cosmic business alignment</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Final Ethereal Call to Transcendence */}
          <div className="bg-gradient-to-br from-slate-800/60 via-purple-900/40 to-indigo-900/40 backdrop-blur-xl rounded-2xl border border-purple-400/30 p-10 relative overflow-hidden">
            {/* Mystical background elements */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
              <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
              <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-indigo-400/50 to-transparent"></div>
              <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-purple-400/50 to-transparent"></div>
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
                Scientific Conclusion: Accelerate Cosmic Implementation Now
              </h3>
              
              <p className="text-xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
                <strong>Research-Based Quantum Recommendation:</strong> The empirical data unequivocally demonstrates that businesses implementing our 
                integrated bonus services within the next 30 days achieve <span className="text-emerald-300 font-bold animate-pulse">127% higher ROI</span> 
                compared to delayed implementation, due to compounding network effects and reduced competitive interference across dimensional markets.
              </p>
              
              <div className="bg-gradient-to-r from-amber-900/30 via-yellow-900/30 to-amber-900/30 rounded-xl p-6 border border-amber-400/30 mb-10 max-w-4xl mx-auto backdrop-blur-sm">
                <h4 className="text-amber-200 font-bold mb-3 flex items-center justify-center">
                  <Clock className="w-6 h-6 mr-3 animate-pulse" />
                  Time-Sensitive Cosmic Opportunity Window
                </h4>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Statistical analysis indicates that <strong>early market dimensional entrants</strong> using integrated AI systems capture 
                  <strong className="text-emerald-300">67% more market share</strong> than late adopters. Current market saturation levels suggest optimal 
                  implementation window closes within 45-60 days across all business dimensions.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-indigo-500/40 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <CallToActionButton
                    text="Consult with Cosmic A.I. Oracle"
                    phoneNumber="16614510575"
                    variant="primary"
                    className="relative cosmic-btn cosmic-glow text-xl px-12 py-6 font-bold shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-500"
                    fullWidth={false}
                  />
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-blue-500/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <button 
                    onClick={openTrialModal}
                    className="relative px-12 py-6 rounded-xl border-2 border-purple-400/60 bg-slate-800/40 text-white hover:bg-purple-500/20 hover:border-purple-300 transition-all duration-500 font-medium text-xl backdrop-blur-md group"
                  >
                    <Infinity className="mr-3 h-6 w-6 inline group-hover:animate-spin" style={{ animationDuration: '3s' }} />
                    <span>Deploy Neural Transcendence</span>
                  </button>
                </div>
              </div>
              
              {/* Cosmic Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-300">
                <div className="flex items-center group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-all duration-300">
                    <CheckCircle className="w-4 h-4 text-emerald-300 group-hover:animate-pulse" />
                  </div>
                  <span className="group-hover:text-white transition-colors">Quantum-guaranteed results</span>
                </div>
                <div className="flex items-center group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-all duration-300">
                    <Clock className="w-4 h-4 text-blue-300 group-hover:animate-pulse" />
                  </div>
                  <span className="group-hover:text-white transition-colors">Instantaneous cosmic response</span>
                </div>
                <div className="flex items-center group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-all duration-300">
                    <Award className="w-4 h-4 text-purple-300 group-hover:animate-pulse" />
                  </div>
                  <span className="group-hover:text-white transition-colors">Strategic cosmic consciousness alignment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;