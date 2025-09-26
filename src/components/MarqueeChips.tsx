import React from 'react';

const defaultItems = [
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind',
  'JWT',
  'Vercel',
  'Render',
  'Firebase',
  'Supabase',
];

type Props = {
  items?: string[];
  speed?: number; // seconds per loop
  className?: string;
};

export const MarqueeChips: React.FC<Props> = ({ items = defaultItems, speed = 18, className }) => (
  <div className={`relative mt-8 overflow-hidden ${className ?? ''}`.trim()}>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    <div className="flex gap-3 whitespace-nowrap will-change-transform" style={{ animation: `marquee ${speed}s linear infinite` }}>
      {items.concat(items).map((it, i) => (
        <span key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
          {it}
        </span>
      ))}
    </div>
    <style>{`@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
  </div>
);
