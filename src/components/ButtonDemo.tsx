import React from 'react';
import { ArrowRight, Rocket, Phone, Star, Shield, Zap, MessageSquare } from 'lucide-react';
import CosmicButton from './CosmicButton';

const ButtonDemo: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 bg-background-dark/90 backdrop-blur-lg rounded-xl border border-purple-500/20">
      <h2 className="text-3xl font-bold mb-8 cosmic-gradient-text">Advanced Button Effects</h2>
      
      <div className="space-y-12">
        {/* Neon Button Showcase */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#B829F7]">Neon Purple Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-lg text-[#B829F7] border border-[#B829F7] hover:bg-[#B829F7]/10 transition-all neon-glow">
              Neon Outline
            </button>
            
            <button className="px-6 py-3 rounded-lg bg-[#B829F7]/10 text-white border border-[#B829F7] hover:bg-[#B829F7]/20 transition-all neon-glow">
              Neon Fill
            </button>
            
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#B829F7] to-[#DA2FFF] text-white hover:shadow-lg hover:shadow-[#B829F7]/30 transition-all neon-glow">
              Neon Gradient
            </button>
            
            <button className="px-6 py-3 rounded-lg bg-transparent text-[#B829F7] border border-[#B829F7] neon-outline">
              Neon Pulse
            </button>
          </div>
        </div>
        
        {/* Primary Button Showcase */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Primary Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <CosmicButton effect="glow">
              Cosmic Glow Button
            </CosmicButton>
            
            <CosmicButton effect="float">
              Floating Button
            </CosmicButton>
            
            <CosmicButton effect="ripple" iconRight={<ArrowRight />}>
              Ripple Effect
            </CosmicButton>
            
            <CosmicButton effect="dimension" iconLeft={<Rocket />}>
              Dimensional
            </CosmicButton>
          </div>
        </div>
        
        {/* Secondary Button Showcase */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Secondary Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <CosmicButton variant="secondary" effect="glow">
              Secondary Glow
            </CosmicButton>
            
            <CosmicButton variant="secondary" effect="border">
              Border Animation
            </CosmicButton>
            
            <CosmicButton variant="secondary" effect="pulse" iconLeft={<Phone />}>
              Call AI Reception
            </CosmicButton>
            
            <CosmicButton variant="secondary" effect="ripple">
              Ripple Effect
            </CosmicButton>
          </div>
        </div>
        
        {/* Particle Effects */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Particle Effects</h3>
          <div className="flex flex-wrap gap-4">
            <CosmicButton effect="stardust">
              Stardust Effect
            </CosmicButton>
            
            <CosmicButton effect="geometry">
              Geometric Patterns
            </CosmicButton>
            
            <CosmicButton effect="nova" iconLeft={<Star />}>
              Nova Explosion
            </CosmicButton>
            
            <CosmicButton effect="noise">
              Cosmic Noise
            </CosmicButton>
          </div>
        </div>
        
        {/* Advanced Effects */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Advanced Effects</h3>
          <div className="flex flex-wrap gap-4">
            <CosmicButton effect="nebula" size="lg">
              Nebula Colors
            </CosmicButton>
            
            <CosmicButton effect="quantum">
              Quantum Vibration
            </CosmicButton>
            
            <CosmicButton effect="stellar" iconLeft={<Shield />}>
              Stellar Energy
            </CosmicButton>
            
            <CosmicButton effect="hyperspace">
              Hyperspace
            </CosmicButton>
          </div>
        </div>
        
        {/* Button Sizes */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Button Sizes</h3>
          <div className="flex flex-wrap items-center gap-4">
            <CosmicButton size="sm" effect="glow">
              Small
            </CosmicButton>
            
            <CosmicButton size="md" effect="glow">
              Medium
            </CosmicButton>
            
            <CosmicButton size="lg" effect="glow">
              Large
            </CosmicButton>
            
            <CosmicButton size="xl" effect="glow">
              Extra Large
            </CosmicButton>
          </div>
        </div>
        
        {/* Special States */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Special States</h3>
          <div className="flex flex-wrap gap-4">
            <CosmicButton effect="glow" disabled>
              Disabled Button
            </CosmicButton>
            
            <CosmicButton effect="laser" iconRight={<Zap />}>
              Laser Sweep
            </CosmicButton>
            
            <CosmicButton effect="ring">
              Ring Effect
            </CosmicButton>
            
            <CosmicButton fullWidth effect="glow" iconLeft={<MessageSquare />}>
              Full Width Button
            </CosmicButton>
          </div>
        </div>
        
        {/* Feature Buttons */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">Feature Buttons</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CosmicButton 
              effect="glow" 
              size="lg" 
              fullWidth 
              iconLeft={<Phone />}
              className="cosmic-text-glow"
            >
              Talk to 24/7 Receptionist Now
            </CosmicButton>
            
            <CosmicButton 
              variant="secondary" 
              effect="dimension" 
              size="lg" 
              fullWidth
              iconRight={<ArrowRight />}
            >
              Begin Your Ascension
            </CosmicButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonDemo;