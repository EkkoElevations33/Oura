import React from 'react';
import ButtonStack from './ButtonStack';
import { Rocket, Zap, Star, Shield, ArrowRight } from 'lucide-react';

const ButtonStackDemo: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-background-dark/90 backdrop-blur-md rounded-xl border border-purple-500/20">
      <h2 className="text-3xl font-bold mb-6 cosmic-gradient-text text-center">Interactive Button Stack Effects</h2>
      <p className="text-gray-300 mb-10 text-center max-w-2xl mx-auto">
        Hover over any button stack to see the cascade effect. Click to see the full fan animation!
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {/* Primary Button Stack */}
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-8 text-purple-300">Launch Button</h3>
          <ButtonStack 
            label="Launch"
            buttonColor="from-purple-600 to-indigo-600"
            icon={<Rocket size={20} />}
            onClick={() => console.log('Launch clicked')}
          />
        </div>
        
        {/* Secondary Button Stack */}
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-8 text-purple-300">Power Button</h3>
          <ButtonStack 
            label="Activate"
            buttonColor="from-green-500 to-emerald-700"
            buttonCount={4}
            icon={<Zap size={20} />}
            onClick={() => console.log('Power clicked')}
          />
        </div>
        
        {/* Third Button Stack */}
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-8 text-purple-300">Premium Button</h3>
          <ButtonStack 
            label="Upgrade"
            buttonColor="from-amber-500 to-orange-600"
            buttonCount={6}
            icon={<Star size={20} />}
            onClick={() => console.log('Premium clicked')}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
        {/* Security Button Stack */}
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-8 text-purple-300">Security Shield</h3>
          <ButtonStack 
            label="Protect"
            buttonColor="from-blue-600 to-sky-600"
            buttonCount={7}
            icon={<Shield size={20} />}
            onClick={() => console.log('Security clicked')}
          />
        </div>
        
        {/* CTA Button Stack */}
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-8 text-purple-300">Call to Action</h3>
          <ButtonStack 
            label="Begin Now"
            buttonColor="from-pink-600 to-rose-600"
            buttonCount={5}
            icon={<ArrowRight size={20} />}
            onClick={() => console.log('CTA clicked')}
          />
        </div>
      </div>
    </div>
  );
};

export default ButtonStackDemo;