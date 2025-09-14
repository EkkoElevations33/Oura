import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ClientLogo from './ClientLogo';

interface Logo {
  name: string;
  industry?: string;
  logoUrl?: string;
}

interface LogoCarouselProps {
  logos: Logo[];
  visibleLogos?: number;
  autoplaySpeed?: number;
}

const LogoCarousel: React.FC<LogoCarouselProps> = ({ 
  logos, 
  visibleLogos = 5,
  autoplaySpeed = 3000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === logos.length - visibleLogos ? 0 : prevIndex + 1
    );
  };
  
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? logos.length - visibleLogos : prevIndex - 1
    );
  };
  
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, autoplaySpeed);
    
    return () => clearInterval(interval);
  }, [isHovered, autoplaySpeed]);
  
  return (
    <div 
      className="logo-carousel relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button 
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-all duration-300"
        onClick={prevSlide}
        aria-label="Previous logos"
      >
        <ChevronLeft className="h-5 w-5 text-white" />
      </button>
      
      <div className="overflow-hidden mx-12">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / visibleLogos)}%)` }}
        >
          {logos.map((logo, index) => (
            <div 
              key={index} 
              className="flex-shrink-0"
              style={{ width: `${100 / visibleLogos}%` }}
            >
              <div className="px-4">
                <ClientLogo 
                  name={logo.name} 
                  industry={logo.industry} 
                  logoUrl={logo.logoUrl} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-all duration-300"
        onClick={nextSlide}
        aria-label="Next logos"
      >
        <ChevronRight className="h-5 w-5 text-white" />
      </button>
      
      <div className="flex justify-center mt-6 space-x-1">
        {Array.from({ length: Math.ceil(logos.length / visibleLogos) }).map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === Math.floor(currentIndex / visibleLogos) 
                ? 'bg-purple-400 w-4' 
                : 'bg-white/20'
            }`}
            onClick={() => setCurrentIndex(index * visibleLogos)}
            aria-label={`Go to logo group ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default LogoCarousel;