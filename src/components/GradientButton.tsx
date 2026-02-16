'use client';

import React from 'react';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

const GradientButton: React.FC<GradientButtonProps> = ({ children, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transform hover:scale-110 hover:rotate-2 transition-all duration-500 group animate-glow ${className}`}
      style={{ backgroundSize: '200% 200%' }}
    >
      <span className="relative z-10 group-hover:animate-pulse-slow">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>
    </button>
  );
};

export default GradientButton;