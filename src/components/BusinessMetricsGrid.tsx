import React, { useEffect, useState, useRef } from 'react';
import { TrendingUp, BarChart2, Users, Clock, ArrowUpRight, Quote, Star } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useModal } from '../context/ModalContext';
import NeuralAdvantageButton from './NeuralAdvantageButton';
import { submitNeuralAdvantageForm, sendNeuralAdvantageWebhook } from '../utils/webhookService';
import AnimatedCounter from './AnimatedCounter';

const BusinessMetricsGrid: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const [isVisible, setIsVisible] = useState(false);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { openNeuralAdvantageModal } = useModal();
  
  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    }
  }, [inView]);
  
  // Handle neural advantage link click
  const handleMetricClick = (metricName: string) => {
    // Capture form data
    const formData = {
      metricSelected: metricName,
      action: "Business Metric Selection",
      page: "Homepage",
      section: "Business Metrics Grid",
      element_id: `metric-${metricName.replace(/\s+/g, '-').toLowerCase()}`,
      interaction_type: "click",
      metric_value: metricName
    };
    
    // Send to old webhook for compatibility, don't block the UI
    submitNeuralAdvantageForm({
      ...formData,
      timestamp: new Date().toISOString()
    }).catch(error => {
      console.error(`Failed to send Neural Advantage webhook for ${metricName}:`, error);
    });
    
    // Send to the new webhook with 5s timeout
    sendNeuralAdvantageWebhook(formData, { timeout: 5000 }).catch(error => {
      console.error(`Failed to send new Neural Advantage webhook for ${metricName}:`, error);
    });
  };
  
  const metrics = [
    {
      title: '385% ROI',
      subtitle: 'Average return within 90 days',
      description: 'Our clients experience unprecedented financial returns, with neural optimization creating immediate efficiency and effectiveness gains that compound over time.',
      quote: '"We\'ve seen our ROI exceed 400% in just the first quarter since implementation." - CFO, Global Financial Services Firm',
      icon: TrendingUp,
      color: 'emerald',
      delay: 0
    },
    {
      title: '217% Higher Conversion',
      subtitle: 'Customer acquisition effectiveness',
      description: 'By aligning customer interaction models with natural decision-making patterns, our clients see dramatic improvements in conversion rates and customer lifetime value.',
      quote: '"Our conversion rate more than tripled within weeks of implementing the neural framework." - CMO, E-Commerce Leader',
      icon: BarChart2,
      color: 'blue',
      delay: 100
    },
    {
      title: '68% Team Engagement Boost',
      subtitle: 'Measured by neural satisfaction indexes',
      description: 'When systems work with rather than against natural brain function, team members report significantly higher satisfaction, engagement, and reduced cognitive load.',
      quote: '"Employee burnout has decreased 72% while productivity metrics have increased." - Chief People Officer, Tech Innovator',
      icon: Users,
      color: 'amber',
      delay: 200
    },
    {
      title: '92% Faster Implementation',
      subtitle: '4-hour setup vs. industry average of 6+ weeks',
      description: 'Our neural-mapped deployment process eliminates traditional implementation barriers, allowing near-immediate realization of competitive advantages.',
      quote: '"We were fully operational in a single afternoon–it defied everything we thought possible." - CTO, Healthcare System',
      icon: Clock,
      color: 'purple',
      delay: 300
    }
  ];

  return (
    <div 
      ref={gridRef}
      className="relative"
    >
      {/* Section Title with Animated Underline */}
      <h3 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-white relative inline-block mx-auto">
        Transformative Outcomes
        <span className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent w-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></span>
      </h3>
      
      <div 
        ref={ref} 
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10"
      >
        {metrics.map((metric, index) => {
          const { title, subtitle, description, quote, icon: Icon, color, delay } = metric;
          
          // Determine color classes based on color prop
          const colorClasses = {
            emerald: {
              iconBg: 'bg-emerald-900/30',
              iconColor: 'text-emerald-400',
              gradientFrom: 'from-emerald-900/20',
              gradientTo: 'to-emerald-900/5',
              border: 'border-emerald-500/30',
              hoverBorder: 'hover:border-emerald-500/50',
              quoteBg: 'bg-emerald-500/10',
              arrowColor: 'text-emerald-400',
              glow: 'shadow-emerald-500/20 hover:shadow-emerald-500/40',
              glowRing: 'ring-emerald-500/20 hover:ring-emerald-500/40'
            },
            blue: {
              iconBg: 'bg-blue-900/30',
              iconColor: 'text-blue-400',
              gradientFrom: 'from-blue-900/20',
              gradientTo: 'to-blue-900/5',
              border: 'border-blue-500/30',
              hoverBorder: 'hover:border-blue-500/50',
              quoteBg: 'bg-blue-500/10',
              arrowColor: 'text-blue-400',
              glow: 'shadow-blue-500/20 hover:shadow-blue-500/40',
              glowRing: 'ring-blue-500/20 hover:ring-blue-500/40'
            },
            amber: {
              iconBg: 'bg-amber-900/30',
              iconColor: 'text-amber-400',
              gradientFrom: 'from-amber-900/20',
              gradientTo: 'to-amber-900/5',
              border: 'border-amber-500/30',
              hoverBorder: 'hover:border-amber-500/50',
              quoteBg: 'bg-amber-500/10',
              arrowColor: 'text-amber-400',
              glow: 'shadow-amber-500/20 hover:shadow-amber-500/40',
              glowRing: 'ring-amber-500/20 hover:ring-amber-500/40'
            },
            purple: {
              iconBg: 'bg-purple-900/30',
              iconColor: 'text-purple-400',
              gradientFrom: 'from-purple-900/20',
              gradientTo: 'to-purple-900/5',
              border: 'border-purple-500/30',
              hoverBorder: 'hover:border-purple-500/50',
              quoteBg: 'bg-purple-500/10',
              arrowColor: 'text-purple-400',
              glow: 'shadow-purple-500/20 hover:shadow-purple-500/40',
              glowRing: 'ring-purple-500/20 hover:ring-purple-500/40'
            }
          }[color];
          
          const isHovered = hoveredMetric === index;
          
          return (
            <div
              key={index}
              className={`bg-gradient-to-br ${colorClasses.gradientFrom} ${colorClasses.gradientTo} backdrop-blur-lg rounded-xl border ${colorClasses.border} p-6 shadow-lg transition-all duration-500 
                ${colorClasses.hoverBorder} ${colorClasses.glow} hover:shadow-xl hover:translate-y-[-5px] relative overflow-hidden group
                transform opacity-0 translate-y-8 ring-1 ${colorClasses.glowRing} ring-opacity-50
                ${isVisible ? 'animate-fade-slide-up opacity-100 translate-y-0' : ''}
                `}
              style={{ 
                animationDelay: `${delay}ms`,
                animationFillMode: 'forwards',
                animationDuration: '0.6s',
                cursor: 'pointer' 
              }}
              onMouseEnter={() => {
                setHoveredMetric(index);
              }}
              onMouseLeave={() => {
                setHoveredMetric(null);
              }}
              onClick={() => handleMetricClick(metric.title)}
              aria-label={`View details about ${metric.title}`}
            >
              {/* Animated gradient accent */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-[100%] bg-gradient-conic from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 animate-[spin_8s_linear_infinite] blur-xl"></div>
                
                {/* Top edge glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000"></div>
                
                {/* Bottom edge glow */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-500"></div>
                
                {/* Side scan line */}
                <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-300 left-0"></div>
                
                {/* Animated scan line */}
                <div className={`absolute top-0 bottom-0 w-px bg-white/50 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-100px] group-hover:translate-x-[400px] ${isHovered ? 'animate-[scanlight_3s_ease-in-out_infinite]' : ''}`}></div>
              </div>
              
              {/* Main header */}
              <div className="flex items-start mb-4 relative z-10">
                <div className={`relative flex-shrink-0 w-16 h-16 ${colorClasses.iconBg} rounded-2xl flex items-center justify-center mr-4 shadow-lg group-hover:shadow-xl transition-all duration-500 transform group-hover:scale-110 overflow-hidden`}>
                  <Icon className={`w-8 h-8 ${colorClasses.iconColor} transform transition-transform group-hover:scale-110 duration-300 z-10`} />
                  
                  {/* Animated accent for icon */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Pulsing ring */}
                  {isHovered && (
                    <div className="absolute inset-0 rounded-2xl border border-white/20 scale-[1.15] animate-[pulse_2s_ease-in-out_infinite]"></div>
                  )}
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-3xl font-bold text-white flex items-center transform transition-all duration-300 group-hover:translate-x-1">
                    <span className="relative">
                      <AnimatedCounter 
                        value={parseInt(title.replace(/\D/g, ''))} 
                        suffix={title.includes('%') ? '%' : ''}
                        duration={2000}
                        className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
                      />
                      <Icon className={`w-8 h-8 ${colorClasses.iconColor} transform transition-transform group-hover:scale-110 duration-300 z-10 ${index === hoveredMetric ? 'icon-pulse-strong' : 'icon-pulse'}`} />
                      
                      {/* Subtle underline on hover */}
                      <span className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
                    </span>
                    <ArrowUpRight className={`ml-2 h-5 w-5 ${colorClasses.arrowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-y-[-2px] group-hover:translate-x-[2px]`} />
                  </h3>
                  <p className="text-gray-400 mt-1 transform transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-300">{subtitle}</p>
                </div>
              </div>
              
              {/* Description with enhanced typography */}
              <div className="mb-4 relative z-10">
                <p className="text-gray-300 leading-relaxed transform transition-all duration-300 group-hover:text-white">{description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BusinessMetricsGrid;