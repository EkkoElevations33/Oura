import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Brain, Calendar, Sparkles, Zap, BarChart, Check, ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const EnhancedFeatureCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  // Track mouse position for subtle parallax effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Features that will rotate through the card
  const features = [
    {
      title: "Neural Self-Optimization",
      icon: Brain,
      description: "AI that evolves with your specific needs",
      color: "from-indigo-600/30 to-purple-600/30"
    },
    {
      title: "Quantum Neural Networks",
      icon: Sparkles,
      description: "10x more powerful than conventional systems",
      color: "from-blue-600/30 to-teal-600/30"
    },
    {
      title: "Cognitive Processing",
      icon: Brain,
      description: "Processes complex queries in milliseconds",
      color: "from-purple-600/30 to-fuchsia-600/30"
    }
  ];

  // Stats displayed at the bottom of the card
  const stats = [
    { value: "385%", label: "ROI Average", color: "text-green-400" },
    { value: "4hrs", label: "Setup Time", color: "text-purple-400" },
    { value: "24/7", label: "Support", color: "text-blue-400" }
  ];
  
  // Animate when in view
  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    }
  }, [inView]);

  // Auto-rotate through features
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isHovered, features.length]);

  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle consultation button click
  const handleConsultationClick = () => {
    navigate('/consultation');
  };

  return (
    <div 
      ref={cardRef}
      className={`relative z-10 w-full max-w-lg transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={ref}>
        {/* Main Card with enhanced styling */}
        <div 
          className="bg-gradient-to-br from-background-dark/95 via-background-dark/90 to-purple-900/20 backdrop-blur-xl rounded-xl overflow-hidden shadow-[0_10px_50px_rgba(147,51,234,0.4)] border border-purple-500/30 transform hover:scale-[1.02] transition-all duration-500"
          style={{
            transform: isHovered 
              ? `perspective(1000px) rotateX(${mousePosition.y * 5}deg) rotateY(${-mousePosition.x * 5}deg)`
              : 'perspective(1000px) rotateX(0) rotateY(0)'
          }}
        >
          {/* Animated Glow Effects */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -inset-[100px] bg-gradient-conic from-[#B829F7]/0 via-[#B829F7]/40 to-[#B829F7]/0 opacity-30 blur-3xl animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B829F7]/50 to-transparent"></div>
            <div className="absolute bottom-0 right-0 w-2/3 h-px bg-gradient-to-l from-transparent via-[#B829F7]/50 to-transparent"></div>
          </div>
          
          {/* Animated scan lines */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-[#B829F7]/0 via-[#B829F7]/50 to-[#B829F7]/0 animate-[scanlight_4s_ease-in-out_infinite_alternate]"></div>
            <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-[#B829F7]/0 via-[#B829F7]/50 to-[#B829F7]/0 animate-[scanlight_3.5s_ease-in-out_infinite_alternate_0.5s]"></div>
            <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-[#B829F7]/0 via-[#B829F7]/50 to-[#B829F7]/0 animate-[scanlight_4.5s_ease-in-out_infinite_alternate_1s]"></div>
          </div>
          
          {/* Card Content */}
          <div className="relative z-10 p-7">
            {/* Enhanced Card Header */}
            <div className="mb-7 flex items-start justify-between">
              <div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 drop-shadow-neon fill-yellow-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
                <h3 className="text-xl font-bold text-transparent bg-gradient-to-r from-white to-[#B829F7] bg-clip-text">Quantum AI Platform</h3>
                <p className="text-purple-200/80 text-sm font-medium">Enterprise-grade market dominance</p>
              </div>
              <div className="p-2.5 rounded-full bg-gradient-to-br from-[#B829F7]/30 to-indigo-500/30 border border-[#B829F7]/30 animate-pulse neon-glow">
                <Sparkles size={20} className="text-[#B829F7]" />
              </div>
            </div>
            
            {/* Enhanced Feature Showcase with Better Transitions */}
            <div className="relative h-[120px] mb-7">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 flex items-start transition-all duration-700 ${
                      index === activeFeature 
                        ? 'opacity-100 transform-none' 
                        : 'opacity-0 translate-y-8'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} border border-purple-500/40 flex items-center justify-center mr-4 shadow-lg shadow-purple-900/10`}>
                      <Icon size={24} className="text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">{feature.title}</h4>
                    <h4 className="text-lg font-bold bg-gradient-to-r from-white to-[#B829F7] bg-clip-text text-transparent">{feature.title}</h4>
                    </div>
                  </div>
                );
              })}
              
              {/* Feature Navigation Indicators */}
              <div className="absolute -bottom-1 left-0 right-0 flex justify-center space-x-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    className={`transition-all duration-300 ${
                      index === activeFeature 
                        ? 'w-10 h-1.5 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full' 
                        : 'w-2 h-1.5 bg-gray-600 rounded-full hover:bg-gray-500'
                    }`}
                    onClick={() => setActiveFeature(index)}
                    aria-label={`View feature ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Enhanced Stats Row with Animated Counting */}
            <div className="grid grid-cols-3 gap-2 mb-7">
              {stats.map((stat, index) => (
                <div
                  key={index} 
                  className="text-center p-3 rounded-lg bg-gradient-to-br from-white/5 to-white/0 hover:from-white/10 hover:to-white/5 border border-white/5 hover:border-[#B829F7]/20 hover:neon-glow transition-all duration-300"
                >
                  <div className={`text-2xl font-bold ${stat.color} animate-pulse`}>{stat.value}</div>
                  <div className="text-xs text-gray-300 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* Enhanced CTA Button with Premium Animation Effects */}
            <button 
              onClick={handleConsultationClick}
              className="group relative w-full py-4 px-6 rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 neon-glow"
            >
              {/* Animated background with shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7] via-indigo-600 to-[#B829F7] bg-[length:200%_100%] animate-[gradient_3s_ease_infinite]"></div>
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 w-full scale-x-0 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 origin-left group-hover:scale-x-100 group-hover:origin-right"></div>
              
              {/* Button content */}
              <div className="relative flex items-center justify-center text-white font-medium">
                <span className="mr-2">Schedule Consultation</span>
                <Calendar className="h-5 w-5 transform transition-transform group-hover:scale-110" />
              </div>
              
              {/* Pulsing glow effect */}
              <div className="absolute inset-0 -z-10 rounded-lg blur opacity-60 transition-all duration-1000 group-hover:opacity-100 bg-gradient-to-r from-[#B829F7] to-indigo-600"></div>
            </button>
          </div>
        </div>
        
        {/* Floating Badge */}
        <div className="absolute bottom-[-12px] left-[-12px] z-20">
          <div className="flex items-center px-3 py-1 bg-gradient-to-r from-[#B829F7] to-[#DA2FFF] rounded-full shadow-lg text-xs text-white font-bold neon-glow">
            <Star className="w-3 h-3 mr-1 fill-yellow-200" />
            <span>#1 AI Platform</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedFeatureCard;