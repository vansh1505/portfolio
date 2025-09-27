import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

type Props = {
  title: string;
  description: string;
  stack: string[];
  image?: string;
  live?: string;
  github?: string;
  type?: string;
  featured?: boolean;
};
export const ProjectCard: React.FC<Props> = ({ title, description, stack, image, live, github, type, featured }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] transition hover:border-primary/40">
      <div className="relative aspect-video overflow-hidden">
        {/* Top badges */}
        {(featured || type) && (
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex gap-2">
            {type && (
              <span className="pointer-events-auto rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white/80 ring-1 ring-white/10 backdrop-blur">
                {type}
              </span>
            )}
            {featured && (
              <span className="pointer-events-auto rounded-full bg-primary/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-primary-foreground ring-1 ring-primary/40 backdrop-blur">
                Featured
              </span>
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
        <img
          alt={`${title} cover`}
          src={
            image ||
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop'
          }
          className="h-full w-full object-cover transition duration-700 ease-out"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        {(live || github) && (
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-6 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex gap-2">
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur transition hover:bg-white/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur transition hover:bg-white/20"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub Repo
                </a>
              )}
            </div>
          </div>
        )}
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
    </div>
  );
};
