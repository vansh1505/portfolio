import React from 'react';
import { motion } from 'framer-motion';

type Tab = { key: string; label: string };

type Props = {
  tabs: Tab[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
};

export const Tabs: React.FC<Props> = ({ tabs, value, onChange, className }) => {
  return (
  <div className={(className ?? '') + ' rounded-xl border border-white/10 bg-white/5 p-1 overflow-x-auto snap-x snap-mandatory'}>
      <div
        className="relative flex gap-1 md:grid"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0,1fr))` }}
        role="tablist"
        aria-label="Skills categories"
      >
        {tabs.map((t) => {
          const active = t.key === value;
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className={
                'relative z-10 rounded-lg px-3 py-2 text-sm transition whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 snap-start ' +
                (active ? 'text-white' : 'text-white/60 hover:text-white')
              }
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${t.key}`}
            >
              {t.label}
              {active && (
                <motion.span
                  layoutId="tab-active-bg"
                  className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-primary/30 to-primary/10"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
