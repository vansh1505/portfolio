import React, { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { TiltCard } from '../components/TiltCard';

const projects = [
  {
    title: 'UniPlace',
    stack: ['Next.js', 'MongoDB', 'Auth', 'SaaS'],
    description:
      'End‑to‑end placement management platform designed like a SaaS with role‑based workflows and scalable architecture.',
    image: '/uniplace.png',
    link: 'https://uniplace.vercel.app/',
    featured: true,
    type: 'SaaS',
  },
  {
    title: 'MuseumMate (SIH 2024)',
    stack: ['AI', 'Chatbot', 'Integrations'],
    description:
      'Chatbot for trip planning, ticket booking, and museum exploration with smooth UX and robust API integrations.',
    image: '/museummate.png',
    link: 'https://museum-mate-vansh.vercel.app/',
    type: 'AI',
  },
  {
    title: 'Raksha (SIH 2025)',
    stack: ['AI', 'Blockchain', 'Safety'],
    description:
      'Smart Tourist Safety & Incident Response ecosystem focusing on real‑time alerts, reporting, and secure data.',
    image: '/raksha.png',
    link: 'https://raksha-nu.vercel.app/',
    type: 'AI',
  },
  {
    title: 'ICCSAI Website',
    stack: ['Hackathon', 'React'],
    description: 'Conference website built during WebWars hackathon — performant, minimal, and accessible.',
    image: '/iccsai.png',
    link: 'https://renderix.vercel.app/',
    type: 'Hackathon',
  },
];

export const Projects: React.FC = () => {
  const [open, setOpen] = useState<null | number>(null);
  const [filter, setFilter] = useState<'All' | 'SaaS' | 'AI' | 'Website' | 'Hackathon'>('All');

  const filtered = useMemo(() => {
    return filter === 'All' ? projects : projects.filter((p) => p.type === filter);
  }, [filter]);
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <p className="mt-2 text-white/70">A selection of shipped work with scalable architecture and clean UX.</p>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          {(['All', 'SaaS', 'AI', 'Website', 'Hackathon'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1 transition ${
                filter === f
                  ? 'border-primary/40 bg-white/10 text-white'
                  : 'border-white/10 bg-white/5 text-white/70 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid with tilt cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((p, idx) => (
            <TiltCard key={p.title} className="cursor-pointer" intensity={10} onClick={() => setOpen(projects.indexOf(p))}>
              <ProjectCard {...p} />
            </TiltCard>
          ))}
        </div>
      </div>
      <CaseStudyModal
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open !== null ? projects[open].title : ''}
        content={
          open !== null ? (
            <div>
              <p>
                {projects[open].description} This case study covers problem framing, system design,
                key decisions, and measurable outcomes. Ask me about auth strategy, API patterns,
                and deployment on Vercel/Render.
              </p>
              <ul className="mt-4 list-disc pl-5 text-white/70">
                <li>Stack: {projects[open].stack.join(', ')}</li>
                <li>Highlights: role-based access, JWT auth, integrations, scalability</li>
                <li>Outcome: fast UX, clean codebase, deploy-ready</li>
              </ul>
            </div>
          ) : null
        }
      />
    </section>
  );
};
