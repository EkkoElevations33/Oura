import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ServiceFeaturesListProps {
  features: string[];
  className?: string;
  checkColor?: string;
  compact?: boolean;
}

/**
 * A component to display a list of service features with customizable styling
 */
const ServiceFeaturesList: React.FC<ServiceFeaturesListProps> = ({
  features,
  className = '',
  checkColor = 'text-green-400',
  compact = false
}) => {
  return (
    <ul className={`space-y-${compact ? '2' : '3'} ${className}`}>
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <div className={`flex-shrink-0 ${compact ? 'w-4 h-4' : 'w-5 h-5'} bg-green-500/20 rounded-full flex items-center justify-center mt-0.5 mr-2`}>
            <CheckCircle className={`${compact ? 'w-2.5 h-2.5' : 'w-3 h-3'} ${checkColor}`} />
          </div>
          <span className={`${compact ? 'text-xs' : 'text-sm'} text-gray-200`}>{feature}</span>
        </li>
      ))}
    </ul>
  );
};

export default ServiceFeaturesList;