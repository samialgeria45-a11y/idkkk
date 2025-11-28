import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  noPadding?: boolean;
  hoverScale?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, noPadding = false, hoverScale = false }) => {
  const isInteractive = onClick || hoverScale;

  return (
    <div 
      onClick={onClick}
      className={`
        bg-surface border border-border rounded-3xl overflow-hidden
        transition-all duration-300 ease-out transform-gpu backface-hidden
        ${isInteractive ? 'hover:scale-[1.02] cursor-pointer hover:shadow-glow hover:border-primary/30' : 'hover:border-white/10'}
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {children}
    </div>
  );
};