import React, { useState } from 'react';
import { CheckCircle, X, Info, Star, Shield } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';
import NeuralAdvantageButton from './NeuralAdvantageButton';
import '../styles/comparison-section.css';

interface FeatureGroup {
  name: string;
  features: Feature[];
}

interface Feature {
  name: string;
  description?: string;
  ourPlatform: boolean | string;
  traditionalService: boolean | string;
  highlight?: boolean;
}

const CompetitiveComparison: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const { openTrialModal, openNeuralAdvantageModal } = useModal();
  
  const featureGroups: FeatureGroup[] = [
    {
      name: "Strategic Experience Architecture",
      features: [
        {
          name: "Continuous Engagement Protocol",
          description: "Uninterrupted availability for client interaction and operational continuity",
          ourPlatform: true,
          traditionalService: "Limited hours only",
          highlight: true
        },
        {
          name: "Individualized Client Framework",
          description: "Precision-engineered communication tailored to specific client profiles",
          ourPlatform: "Advanced",
          traditionalService: "Basic",
          highlight: true
        },
        {
          name: "Response Velocity",
          description: "Time-to-insight between inquiry submission and actionable resolution",
          ourPlatform: "Instantaneous",
          traditionalService: "Hours to days",
          highlight: true
        }
      ]
    },
    {
      name: "Operational Excellence Matrix",
      features: [
        {
          name: "Concurrent Processing Architecture",
          description: "Multiple simultaneous interaction processing capability",
          ourPlatform: "Unlimited",
          traditionalService: "1:1 ratio",
          highlight: true
        },
        {
          name: "Implementation Velocity",
          description: "Time from acquisition to full operational capability",
          ourPlatform: "4 hours",
          traditionalService: "4-8 weeks",
          highlight: true
        },
        {
          name: "Knowledge Transfer Requirements",
          description: "Time investment for system comprehension and utilization proficiency",
          ourPlatform: "Minimal",
          traditionalService: "Extensive",
          highlight: false
        }
      ]
    },
    {
      name: "Cognitive System Capabilities",
      features: [
        {
          name: "Self-Evolution Protocol",
          description: "Autonomous improvement from interaction data and outcome analysis",
          ourPlatform: "Continuous",
          traditionalService: "Manual updates",
          highlight: true
        },
        {
          name: "Multi-Language Intelligence",
          description: "Capability to process and respond in multiple linguistic frameworks",
          ourPlatform: "40+ languages",
          traditionalService: "Limited/Premium",
          highlight: false
        },
        {
          name: "Complex Query Resolution",
          description: "Ability to process, contextualize and resolve multi-variable inquiries",
          ourPlatform: "Advanced reasoning",
          traditionalService: "Escalation required",
          highlight: true
        }
      ]
    },
    {
      name: "Strategic Business Impact",
      features: [
        {
          name: "Resource Optimization Coefficient",
          description: "Increase in operational capacity per team member",
          ourPlatform: "300% enhancement",
          traditionalService: "Baseline",
          highlight: false
        },
        {
          name: "Conversion Acceleration",
          description: "Percentage of inquiries resulting in revenue generation",
          ourPlatform: "42% higher",
          traditionalService: "Market average",
          highlight: true
        },
        {
          name: "Growth Elasticity",
          description: "Capability to accommodate increased demand without proportional resource allocation",
          ourPlatform: "Exponential",
          traditionalService: "Linear scaling",
          highlight: true
        }
      ]
    },
    {
      name: "Financial Architecture",
      features: [
        {
          name: "Comprehensive Investment Analysis",
          description: "Total investment including implementation, integration, and maintenance",
          ourPlatform: "70% optimization",
          traditionalService: "High overhead",
          highlight: true
        },
        {
          name: "Return On Investment Velocity",
          description: "Timeline for investment recovery and positive financial impact",
          ourPlatform: "30-90 days",
          traditionalService: "12-18 months",
          highlight: true
        },
        {
          name: "Infrastructure Requirements",
          description: "Additional systems or technological architecture needed",
          ourPlatform: false,
          traditionalService: true,
          highlight: false
        }
      ]
    }
  ];

  // Show only first 3 groups initially unless "Show All" is clicked
  const displayedGroups = showAll ? featureGroups : featureGroups.slice(0, 3);

  const renderCellContent = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <CheckCircle size={20} className="text-green-400 mx-auto" />
      ) : (
        <X size={20} className="text-gray-500 mx-auto" />
      );
    }
    return <span className="text-sm">{value}</span>;
  };

  return (
    <section id="comparison" className="py-20 px-4 bg-background-light/5 transition-all duration-500">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <EnhancedHeadline
            tag="h2"
            effect="glitch"
            className="text-4xl font-bold mb-4"
          >
            Strategic Competitive Analysis
          </EnhancedHeadline>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Evaluate our quantum-engineered intelligence platform against traditional methodologies to understand the strategic advantages that elevate market-leading organizations.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="text-left p-4 border-b border-gray-700 w-1/3"></th>
                <th className="p-4 border-b border-gray-700 w-1/3 quantum-platform-column">
                  <div className="flex flex-col items-center">
                    <div className="text-lg font-bold text-white mb-1">Quantum AI Platform</div>
                    <div className="flex mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <div className="text-xs text-purple-300">Next-Generation Enterprise Intelligence</div>
                  </div>
                </th>
                <th className="p-4 border-b border-gray-700 w-1/3 legacy-systems-column">
                  <div className="text-lg font-medium text-gray-300 mb-1">Legacy Systems</div>
                  <div className="text-xs text-gray-400">Conventional Business Solutions</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedGroups.map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                  <tr className="feature-category">
                    <td colSpan={3} className="p-3 font-semibold text-purple-200">
                      {group.name}
                    </td>
                  </tr>
                  {group.features.map((feature, featureIndex) => (
                    <tr key={featureIndex} className={`feature-row border-b border-gray-800 ${feature.highlight ? 'highlighted-feature' : ''}`}>
                      <td className="p-4">
                        <div className="flex items-start">
                          <div>
                            <div className="font-medium text-gray-100">{feature.name}</div>
                            {feature.description && (
                              <div className="text-xs text-gray-400 mt-1">{feature.description}</div>
                            )}
                          </div>
                          {feature.highlight && (
                            <span className="advantage-badge ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium">
                              Strategic Advantage
                            </span>
                          )}
                        </div>
                      </td>
                      <td className={`p-4 text-center quantum-cell ${feature.highlight ? 'highlighted-quantum-cell' : ''}`}>
                        {renderCellContent(feature.ourPlatform)}
                      </td>
                      <td className="p-4 text-center legacy-cell">
                        {renderCellContent(feature.traditionalService)}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {!showAll && (
          <div className="mt-6 text-center">
            <button 
              onClick={() => setShowAll(true)}
              className="px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-sm font-medium"
            >
              Reveal All Strategic Categories
            </button>
          </div>
        )}

        <div className="mt-16 text-center comparison-cta flex justify-center">
          <NeuralAdvantageButton
            onClick={openNeuralAdvantageModal}
            trackingId="business-metrics-neural-cta"
            section="Strategic Competitive Analysis"
            text="Explore Your Neural Advantage"
            className="cosmic-btn cosmic-glow neon-glow btn-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default CompetitiveComparison;