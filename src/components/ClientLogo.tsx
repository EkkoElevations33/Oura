import React from 'react';

interface ClientLogoProps {
  name: string;
  industry?: string;
  logoUrl?: string;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ name, industry, logoUrl }) => {
  return (
    <div className="client-logo">
      <div className="h-16 w-40 bg-white/10 rounded flex items-center justify-center border border-white/5 hover:border-purple-500/30 transition-all duration-300 transform hover:scale-105">
        {logoUrl ? (
          <img src={logoUrl} alt={name} className="max-h-10 max-w-[80%] object-contain" />
        ) : (
          <span className="text-lg font-bold tracking-wider text-white/80">{name}</span>
        )}
      </div>
      {industry && <p className="text-xs text-gray-400 mt-1 text-center">{industry}</p>}
    </div>
  );
};

export default ClientLogo;