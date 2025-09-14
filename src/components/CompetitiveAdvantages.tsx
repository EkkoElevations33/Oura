import React from 'react';
import { Clock, Users, Shield, Cpu, Zap, Database, Rocket } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';

const CompetitiveAdvantages: React.FC = () => {
  const { openTrialModal } = useModal();
  
  // Service card data
  const benefits = [
    {
      icon: Clock,
      title: "Time-to-Value Acceleration",
      description: "While others are still implementing, you're already dominating. Our platform delivers measurable results within days of deployment.",
      value: "4-hour setup vs. competitors' 6+ weeks"
    },
    {
      icon: Users,
      title: "Customer Experience Revolution",
      description: "Seize total control of customer engagement with our AI that anticipates needs before they become issues.",
      value: "92% first-contact resolution (vs. industry average 67%)"
    },
    {
      icon: Shield,
      title: "Risk Elimination Framework",
      description: "While competitors require significant upfront investment with uncertain ROI, our elite platform is reserved for serious businesses.",
      value: "Limited slots available for qualifying companies"
    },
    {
      icon: Cpu,
      title: "Cognitive Processing Superiority",
      description: "Our proprietary neural networks crush conventional systems that follow rigid scripts, understanding context, sentiment, and intent.",
      value: "Neural processing handles 97% of complex inquiries"
    },
    {
      icon: Zap,
      title: "Operational Capacity Multiplier",
      description: "Outperform your entire customer service department with a single AI-powered solution that never sleeps or takes breaks.",
      value: "One AI deployment = 5.7 full-time traditional agents"
    },
    {
      icon: Database,
      title: "Knowledge Ecosystem Advantage",
      description: "Unlike competitors' knowledge bases that quickly become outdated, our platform continuously learns and evolves.",
      value: "Self-optimizing system improves by 3% week-over-week"
    },
  ];

  return (
    <section id="advantages" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <EnhancedHeadline 
            tag="h2"
            effect="glitch"
            className="text-5xl font-bold mb-4 font-space"
          >
            Dominate Your Competition
          </EnhancedHeadline>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-space">
            The exclusive advantages that separate market leaders from everyone else
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-white/5 rounded-xl p-6 border border-purple-500/20 h-full transform transition-all duration-300 hover:border-purple-500/40 hover:translate-y-[-5px]">
                <div className="flex items-start">
                  <div className="mr-4 flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-[#B829F7]/20 flex items-center justify-center transform transition-all duration-500 hover:rotate-12 group">
                      <Icon size={24} className="text-[#B829F7] icon-pulse-strong transition-all duration-500 group-hover:scale-110" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white font-space">{benefit.title}</h3>
                    <p className="text-gray-300 mb-3">{benefit.description}</p>
                    <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300 border border-purple-500/30">
                      {benefit.value}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button 
            onClick={openTrialModal}
            className="cosmic-btn cosmic-glow text-xl py-5 px-10 font-bold"
          >
            Ready for Takeoff and Takeover?
            <Rocket className="inline-block ml-2 h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveAdvantages;