import React from 'react';
import { CosmicIcon, FeatureIcon, AnimatedIconSet } from './icons/IconSystem';
import { Heading2, Heading3, BodyText } from './Typography';

export const IconShowcase: React.FC = () => {
  const primaryIcons = [
    'star', 'sparkles', 'zap', 'orbit', 'atom', 'shield'
  ];
  
  const secondaryIcons = [
    'satellite', 'telescope', 'brain', 'cpu', 'lightbulb', 'award'
  ];
  
  const dataIcons = [
    'chart', 'lineChart', 'pieChart', 'database'
  ];
  
  const conceptIcons = [
    'infinity', 'lock', 'users', 'rocket', 'globe', 'layers'
  ];
  
  const geometricIcons = [
    'hexagon', 'aperture', 'compass', 'radar'
  ];
  
  return (
    <div className="icon-showcase py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Heading2 gradient className="mb-12 text-center">Cosmic Icon System</Heading2>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Primary Navigation Icons</Heading3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {primaryIcons.map(icon => (
              <div key={icon} className="flex flex-col items-center">
                <div className="mb-4">
                  <CosmicIcon name={icon as any} size="lg" glow />
                </div>
                <BodyText size="small" className="text-center capitalize">{icon}</BodyText>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Feature Icons</Heading3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {secondaryIcons.map(icon => (
              <div key={icon} className="flex flex-col items-center">
                <div className="mb-4">
                  <FeatureIcon name={icon as any} title={icon} />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Data Visualization Icons</Heading3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {dataIcons.map(icon => (
              <div key={icon} className="flex flex-col items-center">
                <div className="mb-4 geometric-icon-bg">
                  <CosmicIcon name={icon as any} size="lg" color="secondary" />
                </div>
                <BodyText size="small" className="text-center capitalize">{icon}</BodyText>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Concept Icons</Heading3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {conceptIcons.map(icon => (
              <div key={icon} className="flex flex-col items-center">
                <div className="mb-4 cosmic-icon-hover-effect">
                  <CosmicIcon name={icon as any} size="lg" color="accent" />
                </div>
                <BodyText size="small" className="text-center capitalize">{icon}</BodyText>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Geometric Icons</Heading3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {geometricIcons.map(icon => (
              <div key={icon} className="flex flex-col items-center">
                <div className="mb-4">
                  <CosmicIcon name={icon as any} size="lg" color="white" />
                </div>
                <BodyText size="small" className="text-center capitalize">{icon}</BodyText>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <Heading3 className="mb-6">Animated Icon Set</Heading3>
          <div className="flex justify-center py-16">
            <AnimatedIconSet icons={['star', 'atom', 'brain', 'rocket', 'globe', 'shield'] as any} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconShowcase;