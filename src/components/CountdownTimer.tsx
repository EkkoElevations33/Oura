import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  hours?: number;
  minutes?: number;
  seconds?: number;
  onComplete?: () => void;
  className?: string;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  hours = 48,
  minutes = 0,
  seconds = 0,
  onComplete,
  className = ''
}) => {
  // Calculate total seconds
  const calculateTotalSeconds = () => {
    return hours * 3600 + minutes * 60 + seconds;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTotalSeconds());
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onComplete) onComplete();
      return;
    }

    // Pulse effect when time changes to minutes or seconds
    if (timeLeft % 60 === 0 || timeLeft < 300) { // Every minute or when < 5 minutes left
      setIsPulsing(true);
      window.setTimeout(() => setIsPulsing(false), 1000);
    }

    const intervalId = window.setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          window.clearInterval(intervalId);
          if (onComplete) onComplete();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [timeLeft, onComplete]);

  // Format the time
  const formatTime = () => {
    const h = Math.floor(timeLeft / 3600);
    const m = Math.floor((timeLeft % 3600) / 60);
    const s = timeLeft % 60;

    const hDisplay = h > 0 ? `${h}h ` : '';
    const mDisplay = m > 0 ? `${m}m ` : '';
    const sDisplay = s > 0 ? `${s}s` : '';

    return `${hDisplay}${mDisplay}${sDisplay}`.trim();
  };

  // Determine text color based on time left
  const getTextColor = () => {
    if (timeLeft < 300) return 'text-red-500'; // Less than 5 minutes
    if (timeLeft < 3600) return 'text-yellow-400'; // Less than 1 hour
    return 'text-white'; // Default
  };

  return (
    <span 
      className={`font-mono font-bold ${getTextColor()} ${isPulsing ? 'animate-pulse' : ''} ${className}`}
      aria-live="polite"
    >
      {formatTime()}
    </span>
  );
};

export default CountdownTimer;