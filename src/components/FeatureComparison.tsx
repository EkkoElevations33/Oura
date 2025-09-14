import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const FeatureComparison: React.FC = () => {
  const features = [
    {
      name: "Real-time Data Processing",
      ours: { status: "yes", note: "Under 500ms latency" },
      traditional: { status: "partial", note: "5-10 minute delay" },
      competitors: { status: "partial", note: "1-2 minute delay" }
    },
    {
      name: "Quantum Neural Networks",
      ours: { status: "yes", note: "Proprietary architecture" },
      traditional: { status: "no" },
      competitors: { status: "partial", note: "Basic implementation" }
    },
    {
      name: "Predictive Analytics",
      ours: { status: "yes", note: "94% accuracy" },
      traditional: { status: "partial", note: "65% accuracy" },
      competitors: { status: "yes", note: "78% accuracy" }
    },
    {
      name: "Industry-Specific Algorithms",
      ours: { status: "yes", note: "12 industries supported" },
      traditional: { status: "no" },
      competitors: { status: "partial", note: "3 industries" }
    },
    {
      name: "Enterprise Security",
      ours: { status: "yes", note: "Quantum-resistant encryption" },
      traditional: { status: "partial", note: "Standard encryption" },
      competitors: { status: "yes", note: "Advanced encryption" }
    },
    {
      name: "Seamless Integration",
      ours: { status: "yes", note: "200+ integrations" },
      traditional: { status: "partial", note: "Limited APIs" },
      competitors: { status: "partial", note: "50+ integrations" }
    },
    {
      name: "Customizable Dashboards",
      ours: { status: "yes", note: "Drag-and-drop interface" },
      traditional: { status: "no" },
      competitors: { status: "yes", note: "Template-based" }
    },
    {
      name: "24/7 Expert Support",
      ours: { status: "yes", note: "15-minute response time" },
      traditional: { status: "partial", note: "Business hours only" },
      competitors: { status: "partial", note: "24-hour response time" }
    }
  ];

  const renderStatus = (status: string, note?: string) => {
    switch (status) {
      case "yes":
        return (
          <div className="flex flex-col items-center">
            <CheckCircle className="w-6 h-6 text-emerald-400 mb-1" />
            {note && <span className="text-xs text-gray-400">{note}</span>}
          </div>
        );
      case "no":
        return (
          <div className="flex flex-col items-center">
            <XCircle className="w-6 h-6 text-red-400 mb-1" />
            {note && <span className="text-xs text-gray-400">{note}</span>}
          </div>
        );
      case "partial":
        return (
          <div className="flex flex-col items-center">
            <AlertCircle className="w-6 h-6 text-yellow-400 mb-1" />
            {note && <span className="text-xs text-gray-400">{note}</span>}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="comparison-table-wrapper">
      <div className="overflow-x-auto">
        <table className="comparison-table">
          <thead>
            <tr>
              <th className="feature-column">Feature</th>
              <th className="our-column">
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-300 mb-1">Our Solution</div>
                  <div className="text-xs text-gray-400">Stellar AI Platform</div>
                </div>
              </th>
              <th>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-400 mb-1">Traditional Solutions</div>
                  <div className="text-xs text-gray-500">Legacy Systems</div>
                </div>
              </th>
              <th>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-400 mb-1">Competitors</div>
                  <div className="text-xs text-gray-500">Other AI Platforms</div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white/5' : ''}>
                <td className="feature-name">{feature.name}</td>
                <td className="our-feature">{renderStatus(feature.ours.status, feature.ours.note)}</td>
                <td>{renderStatus(feature.traditional.status, feature.traditional.note)}</td>
                <td>{renderStatus(feature.competitors.status, feature.competitors.note)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeatureComparison;