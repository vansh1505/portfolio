import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { TiltCard } from '../components/TiltCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'UniPlace',
    stack: ['Next.js', 'MongoDB', 'Auth', 'SaaS'],
    description:
      'End-to-end campus placement management system built as a SaaS platform. Features include role-based dashboards, ERP sync, eligibility filters, resume uploads, company shortlisting, exam/attendance tracking, and result notifications. Designed with a scalable Next.js + MongoDB architecture.',
    image: '/uniplace.png',
    live: 'https://uniplace.vercel.app/',
    github: 'https://github.com/vansh1505/UniPlace',
    type: 'SaaS',
    featured: true,
  },
  {
    title: 'Raksha (SIH 2025)',
    stack: ['AI', 'ML', 'Blockchain', 'GeoFencing', 'React Native', 'Safety', 'Ecosystem'],
    description:
      'Smart Tourist Safety & Incident Response ecosystem integrating AI anomaly detection, blockchain-based IDs, and geofencing for real-time safety alerts, SOS escalation, and authority dashboards. Designed for scalability in tourism and disaster management.',
    image: '/raksha.jpg',
    live: 'https://youtu.be/F4Ls6Acm3mI',
    github: 'https://github.com/vansh1505/SIH-2025',
    type: 'AI',
    featured: true,
  },
  {
    title: 'Galgotias Tech Conclave 2025',
    stack: ['Next.js', 'Tailwind', 'Framer Motion', 'Vercel'],
    description:
      'Official event website for Galgotias Tech Conclave 2025. Delivered a fast, responsive, and visually engaging platform for schedules, speakers, and event updates, optimized for thousands of student visitors.',
    image: '/galgotiastechconclave.png',
    live: 'https://galgotiastechconclave.in',
    type: 'Website',
  },
  {
    title: 'ICCSAI Website 2025 (WebWars Hackathon — 2nd Place)',
    stack: ['Hackathon', 'UI/UX', 'React', 'Tailwind CSS'],
    description:
      'Built a performant, minimal, and accessible conference website for ICCSAI 2025 during the WebWars hackathon. Achieved 2nd place by delivering a fully functional platform with session schedules, paper submission info, and a clean UI under strict time constraints.',
    image: '/iccsai.png',
    live: 'https://renderix.vercel.app/',
    github: 'https://github.com/vansh1505/WebWars25_Renderix',
    type: 'Hackathon',
  },
  {
    title: 'Portfolio Website',
    stack: ['Next.js', 'Tailwind', 'Framer Motion', 'Lenis', 'Vercel'],
    description:
      'Personal developer portfolio showcasing projects, experience, and achievements. Built with Next.js and Tailwind CSS, enhanced with Framer Motion animations and Lenis smooth scroll.',
    image: '/portfolio.png',
    live: 'https://vansh1505.vercel.app',
    github: 'https://github.com/vansh1505/portfolio',
    type: 'Website',
  },
  {
    title: 'GTC Interview Dashboard',
    stack: ['MongoDB', 'Next.js', 'Google Forms', 'Vercel'],
    description:
      'End-to-end recruitment and paperless interview management system for Galgotias Tech Council. Provided interview dashboards for Club Heads and Core Committee, and automated candidate scoring. Successfully adopted by 25+ clubs simultaneously during recruitment of members.',
    image: '/gtc-interview.jpg',
    // live: '',
    // github: '',
    type: 'Website',
  },
  {
    title: 'MuseumMate (SIH 2024)',
    stack: ['AI', 'Chatbot', 'APIs', 'UX', 'OpenAI', 'BotPress'],
    description:
      'AI-powered museum assistant for Smart India Hackathon 2024. Provided trip planning, ticket booking, and exhibit exploration through conversational AI. Integrated multiple APIs with a focus on seamless UX and scalability for cultural institutions.',
    image: '/museummate.png',
    live: 'https://museum-mate-vansh.vercel.app/',
    github: 'https://github.com/vansh1505/MuseumMate-SIH2024',
    type: 'AI',
  },
  {
    title: 'NovaTAG',
    stack: ['React', 'APIs', 'Space Data', 'Visualization'],
    description:
      'Interactive web platform to explore exoplanets and space discoveries. Provided engaging visualizations, real-time space data integration, and community features for students passionate about astronomy and space science.',
    image: '/nasa.png',
    live: 'https://nova-tag-5onx.vercel.app/',
    github: 'https://github.com/vansh1505/Nasa-Spaceapp-2024',
    type: 'Hackathon',
  }
];

export const Projects: React.FC = () => {
  const [open, setOpen] = useState<null | number>(null);
  const [filter, setFilter] = useState<'All' | 'SaaS' | 'AI' | 'Website' | 'Hackathon'>('All');
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [progress, setProgress] = useState(0);

  const filtered = useMemo(() => {
    return filter === 'All' ? projects : projects.filter((p) => p.type === filter);
  }, [filter]);

  // Update arrow enablement and progress on scroll/resize/content changes
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const x = el.scrollLeft;
      setCanScrollLeft(x > 2);
      setCanScrollRight(x < max - 2);
      setProgress(max > 0 ? Math.min(1, Math.max(0, x / max)) : 0);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update as any);
      ro.disconnect();
    };
  }, [filtered.length]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    // Find the first card width
    const first = el.querySelector('[data-card]') as HTMLElement | null;
    const cardWidth = first ? first.offsetWidth + 24 /* gap */ : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  // Make vertical two-finger scroll move the row horizontally for better UX
  const onWheel = (e: React.WheelEvent) => {
    const el = trackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollBy({ left: e.deltaY, behavior: 'smooth' });
    }
  };
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>
        <p className="mt-2 text-white/70">A selection of shipped work with scalable architecture and clean UX.</p>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          {(['All', 'SaaS', 'AI', 'Website', 'Hackathon'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1 transition ${filter === f
                ? 'border-primary/40 bg-white/10 text-white'
                : 'border-white/10 bg-white/5 text-white/70 hover:text-white'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Horizontal slider */}
        <div className="mt-6 relative">
          {/* Edge masks for classy fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent" />

          {/* Track */}
          <div
            ref={trackRef}
            onWheel={onWheel}
            data-lenis-prevent
            className="relative -mx-3 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-3 pb-2 scrollbar-hide"
          >
            {filtered.map((p) => (
              <div key={p.title} className="snap-start" data-card>
                <TiltCard
                  className="cursor-pointer"
                  intensity={10}
                  onClick={() => setOpen(projects.indexOf(p))}
                >
                  <div className="w-[82vw] max-w-sm sm:w-[420px]">
                    <ProjectCard {...p} />
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              className="pointer-events-auto ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 backdrop-blur transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              className="pointer-events-auto mr-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 backdrop-blur transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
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
                {projects[open].description}
              </p>
              {/* Action buttons */}
              <div className="mt-4 flex flex-wrap gap-3">
                {projects[open].live && (
                  <a
                    href={projects[open].live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20"
                  >
                    Live Demo
                  </a>
                )}
                {projects[open].github && (
                  <a
                    href={projects[open].github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20"
                  >
                    GitHub Repo
                  </a>
                )}
              </div>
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
