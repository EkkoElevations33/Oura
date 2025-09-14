import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

interface ScrambleTextProps {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  scrambleChars?: string;
  glitchIntensity?: number;
  highlightColor?: string;
  scrambleDelay?: number;
}

const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  duration = 1.5,
  delay = 0,
  className = '',
  tag = 'div',
  scrambleChars = '@#%&*+_-|~:<>[]{}',
  glitchIntensity = 3,
  highlightColor = '#a855f7',
  scrambleDelay = 50,
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Start animation when in view
  useEffect(() => {
    if (inView && !isRevealed) {
      setTimeout(() => {
        setIsRevealed(true);
        animateText();
      }, delay * 1000);
    }
  }, [inView, delay, isRevealed]);

  const animateText = () => {
    let iteration = 0;
    const maxIterations = Math.floor(duration * 1000 / scrambleDelay);
    
    // Initialize with fully scrambled text
    setDisplayText(text.split('').map(() => 
      getRandomChar(scrambleChars)
    ).join(''));
    
    intervalRef.current = setInterval(() => {
      if (iteration >= maxIterations) {
        clearInterval(intervalRef.current!);
        setDisplayText(text);
        setAnimationComplete(true);
        return;
      }
      
      iteration++;
      
      // The closer to completion, the more characters get fixed
      const progress = iteration / maxIterations;
      const numFixed = Math.floor(text.length * progress);
      
      setDisplayText(
        text.split('').map((char, index) => {
          // Space characters should stay as spaces
          if (char === ' ') return ' ';
          
          // Keep characters that should be fixed based on progress
          if (index < numFixed) return char;
          
          // Add glitch effect - sometimes randomly show the correct character
          if (Math.random() < 0.1) return char;
          
          // Apply glitch intensity - the higher the intensity, the more scramble
          if (Math.random() > 1 / glitchIntensity) {
            return getRandomChar(scrambleChars);
          }
          
          return char;
        }).join('')
      );
    }, scrambleDelay);
  };

  const getRandomChar = (chars: string) => {
    return chars.charAt(Math.floor(Math.random() * chars.length));
  };

  const TagName = tag as keyof JSX.IntrinsicElements;
  
  return (
    <TagName 
      ref={ref}
      className={`scramble-text ${isRevealed ? 'revealed' : ''} ${animationComplete ? 'complete' : ''} ${className}`}
      style={{
        // Base style for the component
        display: 'inline-block',
        position: 'relative',
        transform: isRevealed ? 'translateY(0)' : 'translateY(20px)',
        opacity: isRevealed ? 1 : 0,
        transition: `transform ${duration}s ease-out, opacity ${duration}s ease-out`,
      }}
      data-scramble-text
    >
      {/* Main text */}
      <span className="scramble-text-content">
        {displayText}
      </span>
      
      {/* Glitch effects */}
      {isRevealed && !animationComplete && (
        <>
          <span 
            className="scramble-text-glitch scramble-text-glitch-1"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: 0.1,
              transform: 'translate(-5px, 0)',
              color: highlightColor,
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
              animation: 'glitch-anim-1 0.2s ease-in-out alternate-reverse infinite',
            }}
          >
            {displayText}
          </span>
          <span 
            className="scramble-text-glitch scramble-text-glitch-2"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: 0.1,
              transform: 'translate(5px, 0)',
              color: highlightColor,
              clipPath: 'polygon(0 80%, 100% 20%, 100% 100%, 0 100%)',
              animation: 'glitch-anim-2 0.3s ease-in-out alternate-reverse infinite',
            }}
          >
            {displayText}
          </span>
        </>
      )}
    </TagName>
  );
};

export default ScrambleText;