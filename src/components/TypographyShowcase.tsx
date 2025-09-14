import React from 'react';
import { 
  Heading1, 
  Heading2, 
  Heading3, 
  Heading4, 
  Lead, 
  BodyText, 
  Caption, 
  Overline, 
  CTAText, 
  ButtonText 
} from './Typography';

export const TypographyShowcase: React.FC = () => {
  return (
    <div className="typography-showcase py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Heading2 gradient className="mb-12 text-center">Cosmic Typography System</Heading2>
        
        <div className="mb-16">
          <Overline>Heading Styles</Overline>
          <div className="space-y-8">
            <div>
              <Caption className="mb-2 text-purple-400">H1 - Main Headlines</Caption>
              <Heading1>Pioneering the Cosmic Frontier</Heading1>
              <BodyText size="small" className="text-gray-400">
                Font: Orbitron, 60px, Weight: 700, Line Height: 1.1
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">H2 - Section Headlines</Caption>
              <Heading2>Celestial Capabilities</Heading2>
              <BodyText size="small" className="text-gray-400">
                Font: Orbitron, 36px, Weight: 700, Line Height: 1.1
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">H3 - Subsection Headlines</Caption>
              <Heading3>Quantum-Grade Security</Heading3>
              <BodyText size="small" className="text-gray-400">
                Font: Orbitron, 24px, Weight: 600, Line Height: 1.25
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">H4 - Component Headlines</Caption>
              <Heading4>Neural Network Architecture</Heading4>
              <BodyText size="small" className="text-gray-400">
                Font: Space Grotesk, 20px, Weight: 600, Line Height: 1.25
              </BodyText>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <Overline>Body Text Styles</Overline>
          <div className="space-y-8">
            <div>
              <Caption className="mb-2 text-purple-400">Lead Text</Caption>
              <Lead>
                Transform your business with AI that delivers 3x faster results than traditional solutions, 
                providing unprecedented insights into market trends and customer behavior.
              </Lead>
              <BodyText size="small" className="text-gray-400">
                Font: Inter, 20px, Weight: 300, Line Height: 1.75
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Body Large</Caption>
              <BodyText size="large">
                Our quantum-grade security ensures your data remains protected against even the most 
                sophisticated threats, while our neural network architecture adapts to your specific needs.
              </BodyText>
              <BodyText size="small" className="text-gray-400">
                Font: Inter, 18px, Weight: 400, Line Height: 1.5
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Body Normal</Caption>
              <BodyText>
                Join the elite network of forward-thinking organizations transforming their industries 
                through advanced artificial intelligence and machine learning solutions.
              </BodyText>
              <BodyText size="small" className="text-gray-400">
                Font: Inter, 16px, Weight: 400, Line Height: 1.5
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Body Small</Caption>
              <BodyText size="small">
                Our platform is trusted by over 150 intelligent business owners who have seen an average 
                ROI of 385% within the first 6 months of implementation.
              </BodyText>
              <BodyText size="small" className="text-gray-400">
                Font: Inter, 14px, Weight: 400, Line Height: 1.5
              </BodyText>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <Overline>Special Text Styles</Overline>
          <div className="space-y-8">
            <div>
              <Caption className="mb-2 text-purple-400">Overline</Caption>
              <Overline>Limited Time Offer</Overline>
              <BodyText size="small" className="text-gray-400">
                Font: Space Grotesk, 12px, Weight: 500, Line Height: 1.5, Letter Spacing: 0.1em, Uppercase
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Caption</Caption>
              <Caption>Enterprise-grade reliability</Caption>
              <BodyText size="small" className="text-gray-400">
                Font: Inter, 12px, Weight: 500, Line Height: 1.5, Letter Spacing: 0.025em, Uppercase
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">CTA Text</Caption>
              <CTAText>Ascend to the Stars</CTAText>
              <BodyText size="small" className="text-gray-400">
                Font: Space Grotesk, 18px, Weight: 600, Letter Spacing: 0.025em
              </BodyText>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Button Text</Caption>
              <ButtonText>Begin Your Journey</ButtonText>
              <BodyText size="small" className="text-gray-400">
                Font: Space Grotesk, 16px, Weight: 500, Letter Spacing: 0.025em, Uppercase
              </BodyText>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <Overline>Text Effects</Overline>
          <div className="space-y-8">
            <div>
              <Caption className="mb-2 text-purple-400">Gradient Text</Caption>
              <Heading3 gradient>Stellar Intelligence Network</Heading3>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Glow Text</Caption>
              <Heading3 glow>Quantum Neural Networks</Heading3>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Reveal Animation</Caption>
              <Heading3 reveal>Cosmic Data Analysis</Heading3>
            </div>
            
            <div>
              <Caption className="mb-2 text-purple-400">Combined Effects</Caption>
              <Heading2 gradient glow reveal>Galactic Transformation</Heading2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypographyShowcase;