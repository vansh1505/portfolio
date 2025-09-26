import React from 'react';

export const ShimmerButton: React.FC<React.ComponentProps<'a'>> = ({ className = '', children, ...props }) => (
  <a
    {...props}
    className={
      'relative inline-flex items-center justify-center overflow-hidden rounded-lg px-5 py-3 text-sm font-medium text-white transition ' +
      'bg-gradient-to-r from-primary-600 to-primary-500 shadow-glow hover:opacity-95 ' +
      className
    }
  >
    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition [mask-image:linear-gradient(to_right,transparent,black,transparent)] group-hover:translate-x-full group-hover:opacity-100" />
    <span className="relative z-10">{children}</span>
  </a>
);
