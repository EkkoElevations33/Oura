import React from 'react';
import ShootingStars from './animations/ShootingStars';

interface AppBackgroundProps {
  children?: React.ReactNode;
}

const AppBackground: React.FC<AppBackgroundProps> = ({ children }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background elements */}
      <div className="space-bg absolute inset-0" />
      <div className="parallax-stars absolute inset-0" />
      
      {/* Shooting stars effect */}
      <ShootingStars 
        interval={3000} // New stars every 3 seconds
        count={2}       // 2 stars per interval
        maxStars={12}   // Maximum of 12 stars visible at once
      />
      
      {/* Content */}
      {children}
    </div>
  );
};

export default AppBackground;