
import React from 'react';

interface NeoCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const NeoCard: React.FC<NeoCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white brutalist-border rounded-[32px] brutalist-shadow brutalist-hover brutalist-active cursor-pointer overflow-hidden transition-all ${className}`}
    >
      {children}
    </div>
  );
};

export default NeoCard;
