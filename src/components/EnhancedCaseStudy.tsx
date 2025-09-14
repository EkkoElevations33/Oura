import React, { useState } from 'react';
import { Clock, CheckCircle, ArrowRight, BarChart2, Users, TrendingUp, Zap, DollarSign, Award } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';

interface CaseStudyProps {
  company: string;
  industry: string;
  logo?: string;
  challenge: string;
  solution: string;
  results: {
    icon: React.ElementType;
    metric: string;
    description: string;
  }[];
  clientQuote?: {
    text: string;
    author: string;
    position: string;
    image?: string;
  };
  timeframe: string;
  visualData?: {
    beforeValue: string;
    afterValue: string;
    label: string;
    percentage: number;
  }[];
}

const EnhancedCaseStudy: React.FC<CaseStudyProps> = ({
  company,
  industry,
  logo,
  challenge,
  solution,
  results,
  clientQuote,
  timeframe,
  visualData
}) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-purple-500/20 overflow-hidden">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <div className="flex items-center mb-2">
            <span className="py-1 px-3 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium mr-3">
              Case Study
            </span>
            <span className="text-sm text-gray-400">{industry}</span>
          </div>
          <h3 className="text-2xl font-bold mb-2">{company}</h3>
          <div className="flex items-center text-sm text-gray-400">
            <Clock size={14} className="mr-1" />
            <span>{timeframe}</span>
          </div>
        </div>
        {logo && <img src={logo} alt={company} className="h-12" />}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <h4 className="text-lg font-semibold mb-3 text-purple-300">The Challenge</h4>
          <p className="text-gray-300">{challenge}</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-3 text-purple-300">Our Solution</h4>
          <p className="text-gray-300">{solution}</p>
        </div>
      </div>

      <h4 className="text-lg font-semibold mb-4 text-purple-300">Measurable Results</h4>
      
      {/* Visual data comparison */}
      {visualData && (
        <div className="mb-8 grid md:grid-cols-3 gap-4">
          {visualData.map((item, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="text-sm text-gray-400 mb-2">{item.label}</div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-400">Before</div>
                  <div className="text-lg">{item.beforeValue}</div>
                </div>
                <div className="transform rotate-90 md:rotate-0">
                  <ArrowRight size={20} className="text-purple-400 mx-2" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">After</div>
                  <div className="text-lg text-green-400">{item.afterValue}</div>
                </div>
              </div>
              <div className="mt-2 text-right">
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                  +{item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {results.map((result, index) => {
          const Icon = result.icon;
          return (
            <div key={index} className="bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center mr-3">
                  <Icon size={16} className="text-purple-400" />
                </div>
                <div className="text-xl font-bold">{result.metric}</div>
              </div>
              <p className="text-sm text-gray-400">{result.description}</p>
            </div>
          );
        })}
      </div>

      {/* Client quote */}
      {clientQuote && (
        <div className="mb-8 bg-white/5 rounded-lg p-6 border border-purple-500/10">
          <div className="text-2xl text-purple-300 opacity-50 mb-2">"</div>
          <blockquote className="text-lg italic text-gray-300 mb-4">
            {clientQuote.text}
          </blockquote>
          <div className="flex items-center">
            {clientQuote.image && (
              <img 
                src={clientQuote.image} 
                alt={clientQuote.author}
                className="w-12 h-12 rounded-full mr-4 object-cover" 
              />
            )}
            <div>
              <div className="font-semibold">{clientQuote.author}</div>
              <div className="text-sm text-gray-400">{clientQuote.position}</div>
            </div>
          </div>
        </div>
      )}

      <div className={`overflow-hidden transition-all duration-500 ${expanded ? 'max-h-[1000px]' : 'max-h-0'}`}>
        <div className="mb-8">
          <h4 className="text-lg font-semibold mb-4 text-purple-300">Implementation Process</h4>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="text-center mb-2 text-purple-400 font-semibold">Phase 1</div>
              <div className="text-sm text-gray-300">Initial assessment and discovery</div>
              <div className="text-xs text-gray-400 mt-1">1-2 weeks</div>
            </div>
            <div className="flex-1 bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="text-center mb-2 text-purple-400 font-semibold">Phase 2</div>
              <div className="text-sm text-gray-300">Solution customization</div>
              <div className="text-xs text-gray-400 mt-1">2-3 weeks</div>
            </div>
            <div className="flex-1 bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="text-center mb-2 text-purple-400 font-semibold">Phase 3</div>
              <div className="text-sm text-gray-300">Implementation & training</div>
              <div className="text-xs text-gray-400 mt-1">1-2 weeks</div>
            </div>
            <div className="flex-1 bg-white/5 rounded-lg p-4 border border-purple-500/10">
              <div className="text-center mb-2 text-purple-400 font-semibold">Phase 4</div>
              <div className="text-sm text-gray-300">Optimization & scaling</div>
              <div className="text-xs text-gray-400 mt-1">Ongoing</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <button 
          onClick={() => setExpanded(!expanded)} 
          className="text-purple-300 flex items-center text-sm"
        >
          {expanded ? 'Show less' : 'Show more details'}
          <ArrowRight size={16} className={`ml-1 transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`} />
        </button>
        
        <div className="flex gap-3">
          <button 
            onClick={() => window.open('#case-study-pdf', '_blank')}
            className="py-2 px-4 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm"
          >
            Download Full Case Study
          </button>
        </div>
      </div>
    </div>
  );
};

const CaseStudiesSection: React.FC = () => {
  return (
    <section id="case-studies" className="py-20 px-4 bg-background-light/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <EnhancedHeadline 
            tag="h2" 
            effect="glitch"
            className="text-4xl font-bold mb-4"
          >
            Success Stories
          </EnhancedHeadline>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how organizations like yours achieved exceptional results with our platform
          </p>
        </div>
        
        <div className="space-y-12">
          <EnhancedCaseStudy 
            company="GlobalTech Solutions"
            industry="Financial Services"
            challenge="GlobalTech was struggling with increasing customer support costs while facing growing demand. Their legacy systems required an average of 15 minutes per support ticket, with customer satisfaction scores declining quarter over quarter."
            solution="We implemented our AI-powered customer support platform, integrating with their existing CRM. The solution included automated ticket routing, intelligent response suggestions, and 24/7 chatbot support with seamless human handoff capabilities."
            timeframe="Implemented in 6 weeks"
            results={[
              {
                icon: Clock,
                metric: "73%",
                description: "Reduction in average resolution time"
              },
              {
                icon: Users,
                metric: "94%",
                description: "Customer satisfaction rating"
              },
              {
                icon: DollarSign,
                metric: "$1.2M",
                description: "Annual cost savings"
              },
              {
                icon: TrendingUp,
                metric: "41%",
                description: "Increase in self-service resolution"
              }
            ]}
            clientQuote={{
              text: "The transformation has been remarkable. We're handling 3x the volume of support requests with the same team size, and our customers are happier than ever with the quick, accurate responses.",
              author: "Jennifer Torres",
              position: "VP of Customer Experience, GlobalTech Solutions",
              image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            }}
            visualData={[
              {
                beforeValue: "15min",
                afterValue: "4min",
                label: "Resolution Time",
                percentage: 73
              },
              {
                beforeValue: "67%",
                afterValue: "94%",
                label: "Customer Satisfaction",
                percentage: 40
              },
              {
                beforeValue: "$2.8M",
                afterValue: "$1.6M",
                label: "Annual Support Costs",
                percentage: 43
              }
            ]}
          />
          
          <EnhancedCaseStudy 
            company="Innovate Retail Group"
            industry="E-commerce"
            challenge="With rapidly scaling operations across 12 countries, Innovate Retail was experiencing significant customer service bottlenecks. Their team couldn't handle the volume of inquiries across multiple languages, resulting in lost sales and negative reviews."
            solution="We deployed our multilingual AI platform with custom integration into their e-commerce platform. The solution provided 24/7 support in 18 languages with real-time inventory and order status capabilities."
            timeframe="Implemented in 4 weeks"
            results={[
              {
                icon: Zap,
                metric: "89%",
                description: "Reduction in response time"
              },
              {
                icon: Users,
                metric: "3.2x",
                description: "Increase in customer engagement"
              },
              {
                icon: BarChart2,
                metric: "27%",
                description: "Lift in conversion rate"
              },
              {
                icon: Award,
                metric: "4.9/5",
                description: "App store rating (up from 3.2)"
              }
            ]}
            clientQuote={{
              text: "The ability to serve our global customers in their native languages 24/7 has completely transformed our business. The ROI has been remarkable, and the platform continues to evolve with our needs.",
              author: "Michael Chen",
              position: "CEO, Innovate Retail Group",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            }}
            visualData={[
              {
                beforeValue: "18min",
                afterValue: "2min",
                label: "Response Time",
                percentage: 89
              },
              {
                beforeValue: "3.2/5",
                afterValue: "4.9/5",
                label: "App Store Rating",
                percentage: 53
              },
              {
                beforeValue: "8%",
                afterValue: "35%",
                label: "Conversion Rate on Chat",
                percentage: 338
              }
            ]}
          />
        </div>
        
        <div className="mt-12 text-center">
          <button 
            onClick={() => window.open('#more-case-studies', '_blank')}
            className="cosmic-btn text-lg cosmic-btn-ripple"
          >
            View All Case Studies
            <ArrowRight className="inline-block ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;