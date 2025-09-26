import React from 'react';

export const GradientBackground: React.FC = () => {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/30 via-primary/10 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] translate-x-1/3 translate-y-1/3 rounded-full bg-gradient-to-tr from-accent/20 via-primary/10 to-transparent blur-3xl" />
    </div>
  );
};
