import React from 'react';
import { 
  Star, 
  Sparkles, 
  Zap, 
  Orbit, 
  Atom, 
  Shield, 
  Satellite, 
  Telescope, 
  Brain, 
  Cpu, 
  Lightbulb, 
  Award, 
  Infinity, 
  BarChart3, 
  LineChart, 
  PieChart, 
  Database, 
  Lock, 
  Users, 
  Rocket, 
  Globe, 
  Layers, 
  Hexagon, 
  Aperture, 
  Compass, 
  Radar
} from 'lucide-react';

export type IconName = 
  | 'star' 
  | 'sparkles' 
  | 'zap' 
  | 'orbit' 
  | 'atom' 
  | 'shield' 
  | 'satellite' 
  | 'telescope' 
  | 'brain' 
  | 'cpu' 
  | 'lightbulb' 
  | 'award' 
  | 'infinity' 
  | 'chart' 
  | 'lineChart' 
  | 'pieChart' 
  | 'database' 
  | 'lock' 
  | 'users' 
  | 'rocket' 
  | 'globe' 
  | 'layers' 
  | 'hexagon' 
  | 'aperture' 
  | 'compass' 
  | 'radar';

export interface CosmicIconProps {
  name: IconName;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  glow?: boolean;
  color?: 'primary' | 'secondary' | 'accent' | 'white';
  className?: string;
}

const iconMap: Record<IconName, React.ElementType> = {
  star: Star,
  sparkles: Sparkles,
  zap: Zap,
  orbit: Orbit,
  atom: Atom,
  shield: Shield,
  satellite: Satellite,
  telescope: Telescope,
  brain: Brain,
  cpu: Cpu,
  lightbulb: Lightbulb,
  award: Award,
  infinity: Infinity,
  chart: BarChart3,
  lineChart: LineChart,
  pieChart: PieChart,
  database: Database,
  lock: Lock,
  users: Users,
  rocket: Rocket,
  globe: Globe,
  layers: Layers,
  hexagon: Hexagon,
  aperture: Aperture,
  compass: Compass,
  radar: Radar
};

const sizeMap = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10'
};

const colorMap = {
  primary: 'text-purple-400',
  secondary: 'text-indigo-400',
  accent: 'text-pink-400',
  white: 'text-white'
};

export const CosmicIcon: React.FC<CosmicIconProps> = ({ 
  name, 
  size = 'md', 
  animated = false, 
  glow = false,
  color = 'primary',
  className = ''
}) => {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in icon system`);
    return null;
  }
  
  const sizeClass = sizeMap[size];
  const colorClass = colorMap[color];
  const animationClass = animated ? 'cosmic-icon-animated' : '';
  const glowClass = glow ? 'cosmic-icon-glow' : '';
  
  return (
    <div className={`cosmic-icon-wrapper ${animationClass}`}>
      <IconComponent 
        className={`cosmic-icon ${sizeClass} ${colorClass} ${glowClass} ${className}`} 
      />
      {glow && <div className="cosmic-icon-glow-effect"></div>}
    </div>
  );
};

// Feature Icon with background and animation
export const FeatureIcon: React.FC<CosmicIconProps & { title?: string }> = ({ 
  name, 
  title,
  size = 'lg', 
  animated = true, 
  glow = true,
  color = 'primary',
  className = ''
}) => {
  return (
    <div className="feature-icon-container">
      <div className="feature-icon-background">
        <CosmicIcon 
          name={name} 
          size={size} 
          animated={animated} 
          glow={glow} 
          color={color}
          className={className}
        />
      </div>
      {title && <div className="feature-icon-title">{title}</div>}
    </div>
  );
};

// Navigation Icon
export const NavIcon: React.FC<CosmicIconProps> = (props) => {
  return <CosmicIcon {...props} size="sm" animated={false} />;
};

// Animated Icon Set for special sections
export const AnimatedIconSet: React.FC<{icons: IconName[]}> = ({ icons }) => {
  return (
    <div className="animated-icon-set">
      {icons.map((icon, index) => (
        <div 
          key={`${icon}-${index}`} 
          className="animated-icon-item"
          style={{ 
            animationDelay: `${index * 0.2}s`,
            transform: `rotate(${index * (360 / icons.length)}deg) translateX(50px)`
          }}
        >
          <CosmicIcon name={icon} size="sm" animated glow />
        </div>
      ))}
    </div>
  );
};