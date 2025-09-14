import React from 'react';
import { Phone, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-background-dark to-background-dark/90 backdrop-blur-sm relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Creator Information with Elegant Cursive Typography */}
          <div className="flex flex-col items-start">
            {/* Elegant cursive Digital Creator & Developer text with enhanced color and styling */}
            <p className="font-['Playball',cursive] text-purple-300 mb-2 tracking-wide text-2xl" 
               style={{ 
                 fontFamily: "'Playball', 'Dancing Script', cursive", 
                 textShadow: "1px 1px 2px rgba(147, 51, 234, 0.3)",
                 letterSpacing: "0.05em", 
                 lineHeight: 1.5 
               }}>
              Digital Creator & Developer
            </p>
            
            {/* Elegant cursive Aaron Jimenez text */}
            <h2 className="font-['Great Vibes',cursive] text-3xl mb-6 relative overflow-hidden group"
                style={{ 
                  fontFamily: "'Great Vibes', 'Tangerine', cursive", 
                  fontWeight: "400",
                  textShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  color: "#FFFFFF" 
                }}>
              {/* Text with slide-up animation */}
              <span className="inline-block animate-slideUp"
                    style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
                Aaron Jimenez
              </span>
              
              {/* Animated flourish underline effect on hover */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-400 
                     transition-all duration-700 ease-in-out group-hover:w-full"
                    style={{
                      backgroundImage: "linear-gradient(to right, transparent, rgba(168, 85, 247, 0.8), transparent)"
                    }}></span>
            </h2>
          </div>

          {/* Contact Options */}
          <div className="flex flex-col items-start">
            <h3 className="font-['Montserrat',sans-serif] font-semibold text-lg text-white mb-4">
              Message Me Directly
            </h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/16022959998"
                className="flex items-center text-white/80 hover:text-white transition-all duration-300 group"
                aria-label="WhatsApp Aaron Jimenez at (602) 295-9998"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-3 group-hover:bg-purple-500/20 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-purple-400" />
                </div>
                <span className="font-['Montserrat',sans-serif] tracking-wide">(602) 295-9998</span>
              </a>
            </div>
          </div>

          {/* Socials Section */}
          <div className="flex flex-col items-start">
            <h3 className="font-['Montserrat',sans-serif] font-semibold text-lg text-white mb-4">
              Socials
            </h3>
            <div className="space-y-4">
              <a
                href="https://www.instagram.com/ekkoterminal_33/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-white/80 hover:text-white transition-all duration-300 group"
                aria-label="Follow on Instagram"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-3 group-hover:bg-purple-500/20 transition-colors duration-300">
                  <Instagram className="w-5 h-5 text-purple-400" />
                </div>
                <span className="font-['Montserrat',sans-serif] tracking-wide">@ekkoterminal_33</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Horizontal Mission Statement that spans full width and animates left-to-right */}
      <div className="w-full overflow-hidden bg-background-dark/90 py-8 border-t border-white/5 mt-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-slideInRight opacity-0" 
               style={{ animationDelay: "0.8s", animationDuration: "1.2s", animationFillMode: "forwards" }}>
            <h3 className="font-['Playfair Display',serif] text-3xl text-transparent bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-300 bg-clip-text mb-6 text-center font-bold tracking-wider drop-shadow-[0_2px_4px_rgba(147,51,234,0.3)]">
              Our Vision & Mission
              <span className="block h-1 w-24 bg-gradient-to-r from-purple-500/20 via-purple-500/80 to-purple-500/20 mx-auto mt-3 rounded-full"></span>
            </h3>
            <div className="text-white/80 leading-relaxed max-w-full mx-auto text-center">
              <p className="font-['Playfair Display',serif] text-base md:text-xl lg:text-2xl mb-4">
                At Ekko Elevations 33, we redefine digital excellence by delivering elite AI-powered solutions—ranging from sophisticated AI receptionists and intelligent chatbots to bespoke website creation. Our mission is to empower visionary businesses with cutting-edge automation and seamless digital experiences that set new standards for efficiency, engagement, and innovation.
              </p>
              <p className="font-['Playfair Display',serif] text-base md:text-xl lg:text-2xl">
                We serve a select clientele who demand the highest caliber of technology and creativity. With a relentless commitment to quality and exclusivity, Ekko Elevations 33 stands at the forefront of digital transformation—elevating brands above the ordinary and ensuring our partners are always ahead of the curve.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright and Legal Links Section */}
      <div className="w-full bg-background-dark/80 py-5 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0">
            <p className="text-white/40 text-sm">
              &copy; 2025 EkkoElevations. All rights reserved.
            </p>
            
            <div className="md:ml-8 flex items-center space-x-2 text-sm">
              <a href="#privacy" className="text-white/40 hover:text-white/70 transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-background-dark rounded px-1">
                Privacy Policy
              </a>
              <span className="text-white/30">|</span>
              <a href="#terms" className="text-white/40 hover:text-white/70 transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-background-dark rounded px-1">
                Terms of Service
              </a>
              <span className="text-white/30">|</span>
              <a href="#contact" className="text-white/40 hover:text-white/70 transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-background-dark rounded px-1">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Font imports and animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Dancing+Script:wght@400;600;700&family=Great+Vibes&family=Tangerine:wght@400;700&family=Playball&display=swap');
        
        .cursive-text-fancy {
          font-family: 'Playball', 'Dancing Script', cursive;
          font-weight: 500;
          letter-spacing: 0.03em;
          text-shadow: 1px 1px 2px rgba(147, 51, 234, 0.2);
          background-image: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(236, 72, 153, 0.5));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          transform: rotate(-1deg);
        }
        
        .cursive-name {
          font-family: 'Great Vibes', 'Tangerine', cursive;
          font-size: 3.2rem;
          line-height: 1.2;
          background-image: linear-gradient(135deg, #fff, #c084fc);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          transform: rotate(-2deg);
        }
        
        .cursive-name::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 10px;
          left: 0;
          bottom: -5px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'%3E%3Cpath d='M0,5 C20,0 30,10 50,5 C70,0 80,10 100,5' stroke='rgba(168, 85, 247, 0.4)' fill='none' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-size: 100% 100%;
          opacity: 0;
          transform: scaleX(0.8);
          transform-origin: center;
          transition: all 0.7s ease;
        }
        
        .cursive-name:hover::after {
          opacity: 1;
          transform: scaleX(1.1);
        }
        
        @keyframes textGlow {
          0%, 100% { 
            text-shadow: 0 0 5px rgba(147, 51, 234, 0.5),
                        0 0 10px rgba(147, 51, 234, 0.3);
            opacity: 1;
          }
          50% { 
            text-shadow: 0 0 10px rgba(147, 51, 234, 0.8),
                        0 0 20px rgba(147, 51, 234, 0.5),
                        0 0 30px rgba(147, 51, 234, 0.3);
            opacity: 0.9;
          }
        }
        
        @keyframes slideUp {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        @keyframes slideInRight {
          0% { transform: translateX(-50px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        
        .animate-slideUp {
          animation: slideUp 0.8s ease-out;
          -webkit-animation: slideUp 0.8s ease-out;
        }
        
        .animate-textGlow {
          animation: textGlow 3s ease-in-out infinite;
          -webkit-animation: textGlow 3s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
          -webkit-animation: fadeIn 1s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 1s ease-out;
          -webkit-animation: slideInRight 1s ease-out;
        }
        
        /* Mission statement hover effect */
        .font-['Playfair\\20 Display',serif] {
          background-image: linear-gradient(90deg, #9333ea, #6366f1);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: rgba(255, 255, 255, 0.8);
          animation: gradientText 4s ease-in-out infinite;
        }
        
        @keyframes gradientText {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }
        
        /* Reduced motion preferences */
        @media (prefers-reduced-motion: reduce) {
          .animate-slideUp,
          .animate-textGlow,
          .animate-fadeIn,
          .animate-slideInRight,
          .font-['Playfair\\20 Display',serif] {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;