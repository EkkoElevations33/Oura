import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

interface AnimatedCounterProps {
  value: number | string;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ 
  value, 
  duration = 2000, 
  prefix = "", 
  suffix = "",
  className = ""
}) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const countRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  
  const numericValue = typeof value === 'string' ? parseFloat(value) : value;
  
  useEffect(() => {
    if (!inView) return;
    
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      
      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function for smoother animation
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(percentage);
      
      const currentCount = Math.floor(easedProgress * numericValue);
      setCount(currentCount);
      
      if (percentage < 1) {
        countRef.current = requestAnimationFrame(animate);
      } else {
        setCount(numericValue);
      }
    };
    
    countRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (countRef.current) {
        cancelAnimationFrame(countRef.current);
      }
    };
  }, [inView, numericValue, duration]);
  
  return (
    <span ref={ref} className={`counter-value ${className}`}>
      {prefix}{count}{suffix}
    </span>
  );
};

export default AnimatedCounter;