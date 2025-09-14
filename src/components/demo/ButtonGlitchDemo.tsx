import React, { useState } from 'react';
import { ArrowRight, Rocket, Package, Star, Shield, Zap } from 'lucide-react';
import GlitchButton from '../GlitchButton';

/**
 * Demo component to showcase different button glitch effects
 * For development & testing purposes
 */
const ButtonGlitchDemo: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-background-dark/70 backdrop-blur-md rounded-xl border border-purple-500/20 shadow-xl">
      <h2 className="text-3xl font-bold mb-6 cosmic-gradient-text">Button Glitch Effect Demo</h2>
      
      <p className="text-gray-300 mb-8">
        Click on any button below to see the glitch effect in action. Each button demonstrates
        a different style and size while using the same glitch animation system.
      </p>
      
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-300">Primary Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <GlitchButton onClick={handleClick}>
              Standard Button
            </GlitchButton>
            
            <GlitchButton onClick={handleClick} className="text-lg">
              Begin Your Ascension
              <ArrowRight className="ml-2 h-5 w-5" />
            </GlitchButton>
            
            <GlitchButton onClick={handleClick} className="cosmic-btn-pulse">
              <Rocket className="mr-2 h-5 w-5" />
              Launch Program
            </GlitchButton>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-300">Secondary Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <GlitchButton variant="secondary" onClick={handleClick}>
              Secondary Button
            </GlitchButton>
            
            <GlitchButton 
              variant="secondary" 
              onClick={handleClick}
              className="border-purple-500/40 bg-purple-500/10"
            >
              <Package className="mr-2 h-5 w-5" />
              Custom Package
            </GlitchButton>
            
            <GlitchButton variant="secondary" onClick={handleClick}>
              Explore Features
              <Star className="ml-2 h-5 w-5" />
            </GlitchButton>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-300">Button Sizes</h3>
          <div className="flex flex-wrap items-center gap-4">
            <GlitchButton onClick={handleClick} className="px-3 py-1 text-sm">
              Small
            </GlitchButton>
            
            <GlitchButton onClick={handleClick}>
              Medium
            </GlitchButton>
            
            <GlitchButton onClick={handleClick} className="px-8 py-4 text-lg">
              Large
            </GlitchButton>
            
            <GlitchButton onClick={handleClick} className="px-10 py-6 text-xl font-bold">
              Extra Large
            </GlitchButton>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-300">Button States</h3>
          <div className="flex flex-wrap gap-4">
            <GlitchButton onClick={handleClick} disabled>
              Disabled Button
            </GlitchButton>
            
            <GlitchButton 
              onClick={handleClick}
              className="focus:ring-4 focus:ring-purple-500/50"
            >
              Focus Visible (Tab)
            </GlitchButton>
            
            <GlitchButton onClick={handleClick} className="cosmic-btn-ripple">
              With Ripple Effect
            </GlitchButton>
          </div>
        </div>
        
        <div className="pt-6 border-t border-purple-500/20">
          <p className="text-center mb-4">
            Click counter: <span className="font-bold text-purple-300">{clickCount}</span>
          </p>
          <div className="flex justify-center">
            <GlitchButton
              onClick={handleClick}
              className="text-lg font-bold cosmic-glow"
            >
              <Shield className="mr-2 h-5 w-5" />
              Test Button Functionality
              <Zap className="ml-2 h-5 w-5" />
            </GlitchButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonGlitchDemo;