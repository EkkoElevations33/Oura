import React, { useState, useRef, useEffect } from 'react';
import { Rocket } from 'lucide-react';

interface ButtonStackProps {
  buttonCount?: number;
  label?: string;
  buttonColor?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

const ButtonStack: React.FC<ButtonStackProps> = ({
  buttonCount = 5,
  label = 'Launch',
  buttonColor = 'from-purple-600 to-indigo-600',
  onClick,
  icon = <Rocket size={20} />,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    setIsClicked(true);
    
    // Reset after animation completes
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setIsClicked(false);
      if (onClick) onClick();
    }, 1000);
  };

  // Generate an array of button elements based on buttonCount
  const buttons = Array.from({ length: buttonCount }, (_, index) => (
    <button
      key={index}
      className={`button-stack-item absolute w-full h-full rounded-lg bg-gradient-to-r ${buttonColor} text-white font-semibold flex items-center justify-center shadow-lg transition-all duration-300`}
      style={{
        zIndex: buttonCount - index,
        transform: isClicked
          ? `translateY(${index * -15}px) translateX(${index * 10}px) rotate(${index * 5}deg) scale(${1 - index * 0.05})`
          : isHovered
          ? `translateY(${index * -3}px) translateX(${index * 2}px) rotate(${index * 1}deg)`
          : `translateY(${index * -1}px)`,
        opacity: isClicked 
          ? 1 - (index * 0.15) 
          : isHovered 
          ? 1 - (index * 0.1) 
          : 1 - (index * 0.05),
        filter: `brightness(${100 - index * 5}%)`,
        transformOrigin: 'bottom left',
      }}
    >
      <span className="flex items-center">
        {icon}
        <span className="ml-2">{label}</span>
      </span>
    </button>
  ));

  return (
    <div
      className={`button-stack relative ${className}`}
      style={{
        width: '180px', 
        height: '50px',
        perspective: '1000px'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {buttons.reverse()}
      {/* Reverse to ensure the top button is last in the DOM and gets the click events */}
    </div>
  );
};

export default ButtonStack;