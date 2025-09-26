import React from 'react';

export const Aurora: React.FC<{ className?: string }> = ({ className }) => (
  <div className={"pointer-events-none absolute inset-0 -z-10 overflow-hidden " + (className ?? '')}>
    <div className="absolute left-1/2 top-[-20%] h-[60rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl" style={{
      background:
        'conic-gradient(from 90deg at 50% 50%, rgba(124,58,237,0.45), rgba(34,211,238,0.35), rgba(124,58,237,0.45))',
      animation: 'auroraSpin 18s linear infinite',
      mixBlendMode: 'screen',
    }} />
    <div className="absolute left-1/3 top-1/2 h-[35rem] w-[35rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]" style={{
      background: 'radial-gradient(circle, rgba(124,58,237,0.45), transparent 60%)',
      animation: 'auroraPulse 8s ease-in-out infinite',
      mixBlendMode: 'screen',
    }} />
    <div className="absolute right-0 top-1/3 h-[40rem] w-[40rem] translate-x-1/4 -translate-y-1/2 rounded-full blur-[100px]" style={{
      background: 'radial-gradient(circle, rgba(34,211,238,0.35), transparent 60%)',
      animation: 'auroraPulse 10s ease-in-out infinite',
      mixBlendMode: 'screen',
    }} />
    <style>{`
      @keyframes auroraSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes auroraPulse { 0%,100% { opacity: 0.65; } 50% { opacity: 1; } }
    `}</style>
  </div>
);
