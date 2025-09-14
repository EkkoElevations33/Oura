import React from 'react';

export const RocketSVG = () => (
  <svg
    viewBox="0 0 32 32"
    className="rocket-svg"
    style={{ filter: 'drop-shadow(0 0 4px rgba(30, 144, 255, 0.5))' }}
  >
    {/* Definitions for gradients and filters */}
    <defs>
      <linearGradient id="metallic" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d9d9d9" />
        <stop offset="50%" stopColor="#c0c0c0" />
        <stop offset="100%" stopColor="#a9a9a9" />
      </linearGradient>
      
      <linearGradient id="blueAccent" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e90ff" />
        <stop offset="100%" stopColor="#0066cc" />
      </linearGradient>
      
      <radialGradient id="flameGradient" cx="50%" cy="15%" r="85%">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="50%" stopColor="#ff8c00" />
        <stop offset="100%" stopColor="#ff0000" />
      </radialGradient>
      
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      
      <filter id="flameBlur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="0.6" />
      </filter>
    </defs>
    
    {/* Main Body */}
    <path
      d="M16 2 L20 20 L16 26 L12 20 Z"
      fill="url(#metallic)"
      className="rocket-body"
      stroke="#a0a0a0"
      strokeWidth="0.3"
    />
    
    {/* Nose Cone */}
    <path
      d="M13 4 Q16 0 19 4"
      fill="url(#metallic)"
      className="rocket-nose"
      stroke="#a0a0a0"
      strokeWidth="0.3"
    />
    
    {/* Windows (blue accents) */}
    <circle
      cx="16"
      cy="10"
      r="1.5"
      fill="url(#blueAccent)"
      className="rocket-window"
      stroke="#1e90ff"
      strokeWidth="0.2"
    />
    
    <circle
      cx="16"
      cy="15"
      r="1"
      fill="url(#blueAccent)"
      className="rocket-window"
      stroke="#1e90ff"
      strokeWidth="0.2"
    />
    
    {/* Side Fins */}
    <path
      d="M12 20 L8 26 L12 22 Z"
      fill="url(#metallic)"
      className="rocket-fin"
      stroke="#a0a0a0"
      strokeWidth="0.3"
    />
    <path
      d="M20 20 L24 26 L20 22 Z"
      fill="url(#metallic)"
      className="rocket-fin"
      stroke="#a0a0a0"
      strokeWidth="0.3"
    />
    
    {/* Blue Accent Stripes */}
    <path
      d="M15.5 6 L16.5 6 L16.5 18 L15.5 18 Z"
      fill="url(#blueAccent)"
      className="rocket-stripe"
    />
    
    {/* Engine Nozzle */}
    <path
      d="M14 26 L18 26 L16 28 Z"
      fill="#a0a0a0"
      className="engine-nozzle"
      stroke="#808080"
      strokeWidth="0.2"
    />
    
    {/* Animated Flame - Frame 1 */}
    <g className="flame-frame flame-frame-1">
      <path
        d="M14 28 Q16 35 18 28"
        fill="url(#flameGradient)"
        className="engine-flame"
        filter="url(#flameBlur)"
        opacity="0.9"
      />
      <path
        d="M15 28 Q16 32 17 28"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur)"
        opacity="0.7"
      />
    </g>
    
    {/* Animated Flame - Frame 2 */}
    <g className="flame-frame flame-frame-2">
      <path
        d="M14.5 28 Q16 36 17.5 28"
        fill="url(#flameGradient)"
        className="engine-flame"
        filter="url(#flameBlur)"
        opacity="0"
      />
      <path
        d="M15.2 28 Q16 33 16.8 28"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur)"
        opacity="0"
      />
    </g>
    
    {/* Animated Flame - Frame 3 */}
    <g className="flame-frame flame-frame-3">
      <path
        d="M14.2 28 Q16 34 17.8 28"
        fill="url(#flameGradient)"
        className="engine-flame"
        filter="url(#flameBlur)"
        opacity="0"
      />
      <path
        d="M15 28 Q16 32.5 17 28"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur)"
        opacity="0"
      />
    </g>
    
    {/* Animated Flame - Frame 4 */}
    <g className="flame-frame flame-frame-4">
      <path
        d="M14.8 28 Q16 37 17.2 28"
        fill="url(#flameGradient)"
        className="engine-flame"
        filter="url(#flameBlur)"
        opacity="0"
      />
      <path
        d="M15.4 28 Q16 34 16.6 28"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur)"
        opacity="0"
      />
    </g>
  </svg>
);

// Create a high-resolution version for Retina/high-DPI displays
export const RocketSVGHighRes = () => (
  <svg
    viewBox="0 0 64 64"
    className="rocket-svg-high-res"
    style={{ filter: 'drop-shadow(0 0 8px rgba(30, 144, 255, 0.5))' }}
  >
    {/* Definitions for gradients and filters */}
    <defs>
      <linearGradient id="metallic-hires" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d9d9d9" />
        <stop offset="50%" stopColor="#c0c0c0" />
        <stop offset="100%" stopColor="#a9a9a9" />
      </linearGradient>
      
      <linearGradient id="blueAccent-hires" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e90ff" />
        <stop offset="100%" stopColor="#0066cc" />
      </linearGradient>
      
      <radialGradient id="flameGradient-hires" cx="50%" cy="15%" r="85%">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="50%" stopColor="#ff8c00" />
        <stop offset="100%" stopColor="#ff0000" />
      </radialGradient>
      
      <filter id="glow-hires" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      
      <filter id="flameBlur-hires" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.2" />
      </filter>
    </defs>
    
    {/* Main Body */}
    <path
      d="M32 4 L40 40 L32 52 L24 40 Z"
      fill="url(#metallic-hires)"
      className="rocket-body"
      stroke="#a0a0a0"
      strokeWidth="0.6"
    />
    
    {/* Nose Cone */}
    <path
      d="M26 8 Q32 0 38 8"
      fill="url(#metallic-hires)"
      className="rocket-nose"
      stroke="#a0a0a0"
      strokeWidth="0.6"
    />
    
    {/* Windows (blue accents) */}
    <circle
      cx="32"
      cy="20"
      r="3"
      fill="url(#blueAccent-hires)"
      className="rocket-window"
      stroke="#1e90ff"
      strokeWidth="0.4"
    />
    
    <circle
      cx="32"
      cy="30"
      r="2"
      fill="url(#blueAccent-hires)"
      className="rocket-window"
      stroke="#1e90ff"
      strokeWidth="0.4"
    />
    
    {/* Side Fins */}
    <path
      d="M24 40 L16 52 L24 44 Z"
      fill="url(#metallic-hires)"
      className="rocket-fin"
      stroke="#a0a0a0"
      strokeWidth="0.6"
    />
    <path
      d="M40 40 L48 52 L40 44 Z"
      fill="url(#metallic-hires)"
      className="rocket-fin"
      stroke="#a0a0a0"
      strokeWidth="0.6"
    />
    
    {/* Blue Accent Stripes */}
    <path
      d="M31 12 L33 12 L33 36 L31 36 Z"
      fill="url(#blueAccent-hires)"
      className="rocket-stripe"
    />
    
    {/* Engine Nozzle */}
    <path
      d="M28 52 L36 52 L32 56 Z"
      fill="#a0a0a0"
      className="engine-nozzle"
      stroke="#808080"
      strokeWidth="0.4"
    />
    
    {/* Animated Flame - Frame 1 (high-res) */}
    <g className="flame-frame-hires flame-frame-hires-1">
      <path
        d="M28 56 Q32 70 36 56"
        fill="url(#flameGradient-hires)"
        className="engine-flame"
        filter="url(#flameBlur-hires)"
        opacity="0.9"
      />
      <path
        d="M30 56 Q32 64 34 56"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur-hires)"
        opacity="0.7"
      />
    </g>
    
    {/* Animated Flame - Frame 2 (high-res) */}
    <g className="flame-frame-hires flame-frame-hires-2">
      <path
        d="M29 56 Q32 72 35 56"
        fill="url(#flameGradient-hires)"
        className="engine-flame"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
      <path
        d="M30.4 56 Q32 66 33.6 56"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
    </g>
    
    {/* Animated Flame - Frame 3 (high-res) */}
    <g className="flame-frame-hires flame-frame-hires-3">
      <path
        d="M28.4 56 Q32 68 35.6 56"
        fill="url(#flameGradient-hires)"
        className="engine-flame"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
      <path
        d="M30 56 Q32 65 34 56"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
    </g>
    
    {/* Animated Flame - Frame 4 (high-res) */}
    <g className="flame-frame-hires flame-frame-hires-4">
      <path
        d="M29.6 56 Q32 74 34.4 56"
        fill="url(#flameGradient-hires)"
        className="engine-flame"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
      <path
        d="M30.8 56 Q32 68 33.2 56"
        fill="#ffd700"
        className="engine-flame-core"
        filter="url(#flameBlur-hires)"
        opacity="0"
      />
    </g>
  </svg>
);

export default RocketSVG;