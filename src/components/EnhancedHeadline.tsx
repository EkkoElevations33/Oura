import React from 'react';
import ScrambleText from './ScrambleText';

interface EnhancedHeadlineProps {
  children: React.ReactNode;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  effect?: 'scramble' | 'glitch' | 'neon' | 'cosmic' | 'gradient';
  delay?: number;
  duration?: number;
}

const EnhancedHeadline: React.FC<EnhancedHeadlineProps> = ({
  children,
  className = '',
  tag = 'h2',
  effect = 'scramble',
  delay = 0,
  duration = 1.5,
}) => {
  // Convert children to string if possible
  const text = typeof children === 'string' ? children : '';
  
  // Handle different effects
  switch (effect) {
    case 'scramble':
      return (
        <ScrambleText
          text={text}
          tag={tag}
          delay={delay}
          duration={duration}
          className={`${className} cosmic-gradient-text`}
        />
      );
      
    case 'glitch':
      return (
        <div className={`glitch-headline-container ${className}`}>
          <div className={`glitch-headline ${className}`} data-text={text}>
            {text}
          </div>
        </div>
      );
      
    case 'neon':
      return (
        <div className={`neon-headline ${className}`} data-text={text}>
          {text}
        </div>
      );
      
    case 'cosmic':
      return (
        <div className={`cosmic-headline ${className}`}>
          {text}
        </div>
      );
      
    case 'gradient':
      return (
        <div className={`cosmic-gradient-text ${className}`}>
          {text}
        </div>
      );
      
    default:
      return React.createElement(
        tag,
        { className: `${className} cosmic-gradient-text` },
        children
      );
  }
};

export default EnhancedHeadline;