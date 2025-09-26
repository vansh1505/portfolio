import React from 'react';

export const AnimatedGrid: React.FC = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-30 opacity-[0.08]"
    style={{
      backgroundImage:
        'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
      backgroundSize: '40px 40px',
      animation: 'gridShift 30s linear infinite',
    }}
  />
);

// Add global keyframes via a style tag (safe for small usage)
export const AnimatedGridStyle: React.FC = () => (
  <style>{`
  @keyframes gridShift { from { background-position: 0 0, 0 0; } to { background-position: 40px 40px, 40px 40px; } }
  `}</style>
);
