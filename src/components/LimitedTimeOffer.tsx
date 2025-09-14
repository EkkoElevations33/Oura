import React, { useState, useEffect } from 'react';
import { Timer, ArrowRight } from 'lucide-react';

const LimitedTimeOffer: React.FC = () => {
  const [days, setDays] = useState(3);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(37);
  const [seconds, setSeconds] = useState(42);
  
  useEffect(() => {
    const timer = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        setSeconds(59);
        if (minutes > 0) {
          setMinutes(minutes - 1);
        } else {
          setMinutes(59);
          if (hours > 0) {
            setHours(hours - 1);
          } else {
            setHours(23);
            if (days > 0) {
              setDays(days - 1);
            }
          }
        }
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [days, hours, minutes, seconds]);
  
  return (
    <div className="limited-time-offer">
      <div className="bg-gradient-to-r from-purple-900/40 to-indigo-900/40 rounded-xl p-6 border border-purple-500/20">
        <div className="flex items-center mb-4">
          <Timer className="h-6 w-6 text-purple-400 mr-2" />
          <h3 className="text-xl font-bold">Limited Time Offer</h3>
        </div>
        
        <p className="text-gray-300 mb-6">
          Sign up now and get 30% off your first 3 months plus free onboarding ($5,000 value)
        </p>
        
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="countdown-item">
            <div className="countdown-value">{days}</div>
            <div className="countdown-label">Days</div>
          </div>
          
          <div className="countdown-item">
            <div className="countdown-value">{hours}</div>
            <div className="countdown-label">Hours</div>
          </div>
          
          <div className="countdown-item">
            <div className="countdown-value">{minutes}</div>
            <div className="countdown-label">Minutes</div>
          </div>
          
          <div className="countdown-item">
            <div className="countdown-value">{seconds}</div>
            <div className="countdown-label">Seconds</div>
          </div>
        </div>
        
        <button className="cosmic-btn w-full primary-cta">
          Claim Your Discount
          <ArrowRight className="inline-block ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default LimitedTimeOffer;