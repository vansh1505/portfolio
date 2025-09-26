import React from 'react';

type Props = {
  title: string;
  description: string;
  stack: string[];
  image?: string; // placeholder/base64 or external URL; user can replace later
  link?: string;
};

export const ProjectCard: React.FC<Props> = ({ title, description, stack, image, link }) => {
  return (
    <a
      href={link || '#'}
      target={link ? '_blank' : undefined}
      rel={link ? 'noreferrer' : undefined}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] transition hover:border-primary/40"
    >
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
        <img
          alt="project cover"
          src={
            image ||
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop'
          }
          className="h-full w-full object-cover transition duration-700 ease-out"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-white/70">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-white/80 ring-1 ring-white/10">
              {s}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
};
