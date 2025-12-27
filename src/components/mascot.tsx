import React from 'react';

const Mascot = () => {
  return (
    <div className="relative group w-48 h-48">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <path fill="hsl(var(--primary))" d="M100 50 Q50 100 100 150 Q150 100 100 50Z" className="transition-transform duration-300 group-hover:scale-105" />
        
        {/* Eyes */}
        <circle cx="85" cy="90" r="8" fill="white" />
        <circle cx="115" cy="90" r="8" fill="white" />
        <circle cx="87" cy="92" r="4" fill="black" className="transition-transform duration-200 group-hover:translate-x-1" />
        <circle cx="117" cy="92" r="4" fill="black" className="transition-transform duration-200 group-hover:translate-x-1" />
        
        {/* Antenna */}
        <line x1="100" y1="50" x2="100" y2="30" stroke="hsl(var(--primary))" strokeWidth="3" />
        <circle cx="100" cy="25" r="5" fill="hsl(var(--accent))" className="animate-pulse" />

        {/* Mouth */}
        <path d="M90 120 Q100 130 110 120" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />

      </svg>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-max px-3 py-1 bg-background border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-sm font-medium">Ready for a quest?</p>
      </div>
    </div>
  );
};

export default Mascot;
