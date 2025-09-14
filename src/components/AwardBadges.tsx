import React from 'react';
import { 
  Trophy, 
  Award, 
  Shield, 
  Star, 
  Zap, 
  Brain, 
  Cpu, 
  Lightbulb,
  Database,
  Users,
  LineChart
} from 'lucide-react';

interface AwardBadgeProps {
  title: string;
  year: string;
  icon: React.ElementType;
}

export const AwardBadge: React.FC<AwardBadgeProps> = ({ title, year, icon: Icon }) => {
  return (
    <div className="award-badge shadow-glow">
      <div className="award-icon">
        <Icon className="h-8 w-8 text-yellow-400" />
      </div>
      <div className="award-info">
        <div className="award-title">{title}</div>
        <div className="award-year">{year}</div>
      </div>
    </div>
  );
};

const AwardBadges: React.FC = () => {
  const awards = [
    { title: "AI Excellence Award", year: "2025", icon: Trophy },
    { title: "Innovation Leader", year: "2024", icon: Lightbulb },
    { title: "Security Pioneer", year: "2025", icon: Shield },
    { title: "Best Enterprise Solution", year: "2024", icon: Award },
    { title: "Top AI Platform", year: "2025", icon: Star },
    { title: "Data Processing Award", year: "2024", icon: Database },
    { title: "Customer Success", year: "2025", icon: Users },
    { title: "Tech Innovator", year: "2024", icon: Cpu },
    { title: "Analytics Excellence", year: "2025", icon: LineChart },
    { title: "Industry Disruptor", year: "2024", icon: Zap },
    { title: "Best ML Implementation", year: "2025", icon: Brain },
    { title: "Enterprise Ready Award", year: "2024", icon: Shield },
    { title: "Growth Leader", year: "2025", icon: LineChart },
    { title: "Security Excellence", year: "2024", icon: Shield },
    { title: "Best AI Integration", year: "2025", icon: Cpu },
    { title: "Data Innovation Award", year: "2024", icon: Database },
    { title: "Customer Experience", year: "2025", icon: Users }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
      {awards.map((award, index) => (
        <AwardBadge 
          key={index}
          title={award.title}
          year={award.year}
          icon={award.icon}
        />
      ))}
    </div>
  );
};

export default AwardBadges;