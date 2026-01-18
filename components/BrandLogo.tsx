
import React from 'react';
import { ASSETS } from '../constants';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: number;
}

const BrandLogo: React.FC<LogoProps> = ({ className = "", showTagline = false, size = 64 }) => {
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`} style={{ width: size, height: showTagline ? 'auto' : size }}>
      <div 
        className="rounded-full overflow-hidden border-2 border-[#fdb813] shadow-md bg-white"
        style={{ width: size, height: size }}
      >
        <img 
          src={ASSETS.IMAGES.LOGO} 
          alt="MSN Projects Logo" 
          className="w-full h-full object-cover"
          onError={(e) => {
            // Ultimate fallback to a placeholder if even the fallback URL fails
            e.currentTarget.src = "https://placehold.co/200x200?text=MSN";
          }}
        />
      </div>
      
      {showTagline && (
        <span className="mt-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center">
          Ideas To Impact
        </span>
      )}
    </div>
  );
};

export default BrandLogo;
