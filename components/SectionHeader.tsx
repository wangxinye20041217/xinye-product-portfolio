
import React from 'react';

interface SectionHeaderProps {
  title: string;
  bgColor?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, bgColor = 'bg-pink-300' }) => {
  return (
    <div className="relative inline-block mb-12">
      <div className={`absolute inset-0 brutalist-border brutalist-shadow -rotate-1 transform -translate-y-1 translate-x-1 ${bgColor}`}></div>
      <h2 className="relative px-6 py-2 text-5xl font-black brutalist-border bg-white italic tracking-tighter">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
