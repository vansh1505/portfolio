import React from 'react';

export const GradientMesh: React.FC = () => (
  <svg className="fixed -z-40 h-full w-full" viewBox="0 0 800 600" aria-hidden>
    <defs>
      <radialGradient id="g1" cx="20%" cy="10%" r="50%">
        <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="g2" cx="80%" cy="20%" r="50%">
        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="g3" cx="50%" cy="90%" r="50%">
        <stop offset="0%" stopColor="#9333EA" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="#0B0B0F" />
    <rect width="800" height="600" fill="url(#g1)" />
    <rect width="800" height="600" fill="url(#g2)" />
    <rect width="800" height="600" fill="url(#g3)" />
  </svg>
);
