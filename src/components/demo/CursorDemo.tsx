import React, { useState } from 'react';
import { Mouse, Eye, Hand, Type, Image, ExternalLink, ArrowRight } from 'lucide-react';

/**
 * Demo component to showcase the enhanced cursor system
 * Demonstrates all hover states and interactions
 */
const CursorDemo: React.FC = () => {
  const [currentDemo, setCurrentDemo] = useState('overview');
  
  const demoSections = [
    { id: 'overview', name: 'Overview', icon: Eye },
    { id: 'buttons', name: 'Buttons', icon: Hand },
    { id: 'links', name: 'Links', icon: ExternalLink },
    { id: 'forms', name: 'Forms', icon: Type },
    { id: 'media', name: 'Media', icon: Image },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background-dark via-purple-900/20 to-background-dark p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 cosmic-gradient-text">Enhanced Cursor System Demo</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience our advanced cursor system with multiple hover states, smooth animations, and interactive feedback.
          </p>
        </div>
        
        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 mb-12">
          {demoSections.map(section => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setCurrentDemo(section.id)}
                className={`px-6 py-3 rounded-lg flex items-center transition-all ${
                  currentDemo === section.id 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {section.name}
              </button>
            );
          })}
        </nav>
        
        {/* Demo Content */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-purple-500/20">
          {currentDemo === 'overview' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Cursor System Overview</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-purple-300">Features</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <Mouse className="w-5 h-5 mr-2 mt-0.5 text-purple-400" />
                      <span>Smooth 60fps cursor tracking</span>
                    </li>
                    <li className="flex items-start">
                      <Mouse className="w-5 h-5 mr-2 mt-0.5 text-purple-400" />
                      <span>5 distinct hover states</span>
                    </li>
                    <li className="flex items-start">
                      <Mouse className="w-5 h-5 mr-2 mt-0.5 text-purple-400" />
                      <span>Particle trail effects</span>
                    </li>
                    <li className="flex items-start">
                      <Mouse className="w-5 h-5 mr-2 mt-0.5 text-purple-400" />
                      <span>Click ripple animations</span>
                    </li>
                    <li className="flex items-start">
                      <Mouse className="w-5 h-5 mr-2 mt-0.5 text-purple-400" />
                      <span>Accessibility compliant</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-purple-300">Hover States</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="font-medium text-white mb-1">Default</div>
                      <div className="text-sm text-gray-400">Small white dot with subtle glow</div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="font-medium text-white mb-1">Links</div>
                      <div className="text-sm text-gray-400">Enlarged with mix-blend-mode difference</div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="font-medium text-white mb-1">Buttons</div>
                      <div className="text-sm text-gray-400">Purple gradient with pulsing glow</div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="font-medium text-white mb-1">Images</div>
                      <div className="text-sm text-gray-400">Smaller with orange/red gradient</div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="font-medium text-white mb-1">Text Fields</div>
                      <div className="text-sm text-gray-400">Transforms to text cursor with blink</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {currentDemo === 'buttons' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Button Interactions</h2>
              <p className="text-gray-300 mb-8">
                Hover over these buttons to see the cursor transform with pulsing glow effects and ripple animations.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <button className="cosmic-btn py-4 px-6">
                  Primary Button
                </button>
                <button className="cosmic-btn-secondary py-4 px-6">
                  Secondary Button
                </button>
                <button className="py-4 px-6 bg-green-600 hover:bg-green-700 rounded-lg text-white transition-colors">
                  Success Button
                </button>
                <button className="py-4 px-6 bg-red-600 hover:bg-red-700 rounded-lg text-white transition-colors">
                  Danger Button
                </button>
                <button className="py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg text-white">
                  Gradient Button
                </button>
                <button className="py-4 px-6 border-2 border-purple-500 text-purple-400 rounded-lg hover:bg-purple-500 hover:text-white transition-colors">
                  Outline Button
                </button>
              </div>
            </div>
          )}
          
          {currentDemo === 'links' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Link Interactions</h2>
              <p className="text-gray-300 mb-8">
                Hover over these links to see the cursor scale up with mix-blend-mode difference effect.
              </p>
              
              <div className="space-y-4">
                <div><a href="#" className="text-purple-400 hover:text-purple-300 underline text-lg">Regular text link with underline</a></div>
                <div><a href="#" className="text-white hover:text-purple-300 text-xl font-semibold">Bold navigation link</a></div>
                <div><a href="#" className="inline-flex items-center text-indigo-400 hover:text-indigo-300">Link with icon <ExternalLink className="ml-1 w-4 h-4" /></a></div>
                <div>
                  <a href="#" className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all">
                    Button-styled link
                  </a>
                </div>
              </div>
            </div>
          )}
          
          {currentDemo === 'forms' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Form Field Interactions</h2>
              <p className="text-gray-300 mb-8">
                Hover over these form fields to see the cursor transform into a text cursor with blinking animation.
              </p>
              
              <form className="space-y-6 max-w-2xl">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your full name" 
                    className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 text-white focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com" 
                    className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 text-white focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Your message here..." 
                    className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 text-white focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Service Type</label>
                  <select className="w-full p-3 rounded-lg bg-white/5 border border-purple-500/30 text-white focus:border-purple-400 focus:ring focus:ring-purple-500/20 transition-colors">
                    <option value="">Select a service</option>
                    <option value="website">Website Development</option>
                    <option value="ai">AI Solutions</option>
                    <option value="consulting">Consulting</option>
                  </select>
                </div>
              </form>
            </div>
          )}
          
          {currentDemo === 'media' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Media Interactions</h2>
              <p className="text-gray-300 mb-8">
                Hover over images and media elements to see the cursor shrink with warm colors.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group">
                  <img 
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Technology dashboard"
                    className="w-full h-48 object-cover rounded-lg transition-transform hover:scale-105"
                  />
                  <p className="text-sm text-gray-400 mt-2">Technology Dashboard</p>
                </div>
                
                <div className="group">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Business analytics"
                    className="w-full h-48 object-cover rounded-lg transition-transform hover:scale-105"
                  />
                  <p className="text-sm text-gray-400 mt-2">Business Analytics</p>
                </div>
                
                <div className="group">
                  <img 
                    src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="AI visualization"
                    className="w-full h-48 object-cover rounded-lg transition-transform hover:scale-105"
                  />
                  <p className="text-sm text-gray-400 mt-2">AI Visualization</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Instructions */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/5 rounded-full border border-purple-500/30">
            <Mouse className="w-4 h-4 mr-2 text-purple-400" />
            <span className="text-sm text-gray-300">Move your cursor around to experience the enhanced effects</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CursorDemo;