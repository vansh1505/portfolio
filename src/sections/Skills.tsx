import React, { useMemo, useState } from 'react';
import { Tabs } from '../components/Tabs';
import { CodeXml, Server, Wrench, Braces, BarChart3, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const skills = {
  frontend: ['React', 'Next.js', 'TailwindCSS', 'JavaScript', 'HTML5', 'CSS3', 'React Native', 'Framer Motion'],
  backend: ['Node.js', 'Express', 'MySQL', 'MongoDB', 'Json Web Token', 'OAuth', 'Socket.io'],
  tools: ['Git', 'GitHub', 'Vercel', 'Firebase', 'Hardhat', 'Solidity', 'Postman', 'Google Cloud', 'Expo', 'Amazon Web Services'],
  languages: ['Java', 'Python', 'JavaScript', 'Bash', 'TypeScript'],
} as const;

type Status = 'Core' | 'Used' | 'Exploring';

const status: Record<string, Status> = {
  // frontend
  React: 'Core',
  'Next.js': 'Core',
  'Tailwind CSS': 'Core',
  JavaScript: 'Core',
  HTML: 'Used',
  CSS: 'Used',
  // backend
  Nodejs: 'Core',
  Expressjs: 'Core',
  MongoDB: 'Core',
  'Json Web Token': 'Used',
  OAuth: 'Used',
  MySQL: 'Used',
  'Socket.io': 'Used',

  // tools
  Git: 'Core',
  Vercel: 'Core',
  Firebase: 'Used',
  Hardhat: 'Exploring',
  'Solidity': 'Exploring',
  Postman: 'Used',
  'Google Cloud': 'Used',
  Expo: "Exploring",
  'Amazon Web Services': 'Used',
  // languages
  Java: 'Core',
  Python: 'Used',
  TypeScript: 'Used',
};

const statusStyle: Record<Status, string> = {
  Core: 'border-emerald-400/30 text-emerald-200/90 bg-emerald-400/10',
  Used: 'border-sky-400/30 text-sky-200/90 bg-sky-400/10',
  Exploring: 'border-violet-400/30 text-violet-200/90 bg-violet-400/10',
};

const pillars = [
  {
    icon: <CodeXml className="h-10 w-10 text-primary-400" />,
    title: 'Frontend Craft',
    desc: 'Accessible, motion-friendly interfaces with reusable components.',
  },
  {
    icon: <Server className="h-10 w-10 text-primary-400" />,
    title: 'Backend Reliability',
    desc: 'Express APIs, auth/JWT flows, and database design for growth.',
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary-400" />,
    title: 'Dev & DX',
    desc: 'Clean architecture, CI-ready repos, and readable code.',
  },
  {
    icon: <Braces className="h-10 w-10 text-primary-400" />,
    title: 'Languages',
    desc: 'Java for DSA, Python for quick scripting and automation.',
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-primary-400" />,
    title: 'Scalability & Performance',
    desc: 'Optimized queries, caching, and state management for apps that scale.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary-400" />,
    title: 'Collaboration & Growth',
    desc: 'Team-friendly code with documentation and adaptability for evolving needs.',
  }
];


export const Skills: React.FC = () => {
  const [tab, setTab] = useState<'frontend' | 'backend' | 'tools' | 'languages'>('frontend');
  const tabs = [
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'tools', label: 'Tools' },
    { key: 'languages', label: 'Languages' },
  ];

  const normalize = (s: string): string => {
    switch (s) {
      case 'TailwindCSS': return 'Tailwind CSS';
      case 'HTML5': return 'HTML';
      case 'CSS3': return 'CSS';
      case 'Node.js': return 'Nodejs';
      case 'Express': return 'Expressjs';
      default: return s;
    }
  };

  const iconPathFor = (s: string): { url: string; alt: string; fallback?: string } => {
    // Special cases first
    if (s === 'Amazon Web Services') return { url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', alt: 'AWS' };
    if (s === 'Json Web Token') return { url: 'https://www.jwt.io/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fjwt-flower.f20616b0.png&w=3840&q=75', alt: 'JWT' };
    if (s === 'React Native') return { url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', alt: 'React Native' };
    // Common names that differ from devicon folder names
    const folderMap: Record<string, string> = {
      'TailwindCSS': 'tailwindcss',
      'Next.js': 'nextjs',
      'Node.js': 'nodejs',
      'Socket.io': 'socketio',
      'Google Cloud': 'googlecloud',
      'TypeScript': 'typescript',
      'JavaScript': 'javascript',
      'HTML5': 'html5',
      'CSS3': 'css3',
      'MySQL': 'mysql',
      'MongoDB': 'mongodb',
      'Express': 'express',
      'GitHub': 'github',
    };
    const folder = folderMap[s] || s.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');
    // Prefer original, fallback to plain
    const base = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${folder}/${folder}`;
    return { url: `${base}-original.svg`, alt: s, fallback: `${base}-plain.svg` };
  };

  const counts = useMemo(() => {
    const list = skills[tab];
    let core = 0,
      used = 0,
      exploring = 0;
    list.forEach((s) => {
      const st = status[normalize(s)] || 'Core';
      if (st === 'Core') core += 1;
      else if (st === 'Used') used += 1;
      else exploring += 1;
    });
    return { total: list.length, core, used, exploring };
  }, [tab]);

  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>

  <div className="mt-6 grid gap-4 sm:gap-6 md:grid-cols-2">
          {/* Pillars card */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/40 via-white/10 to-accent/40">
            <div className="rounded-2xl bg-[#0F0F14] p-6">
              <p className="text-white/70">What I optimize for</p>
              <div className="mt-4 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    className="glass rounded-xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      {p.icon}
                      <div>
                        <p className="font-medium text-white">{p.title}</p>
                        <p className="text-sm text-white/70">{p.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {/* soft background accents */}
              <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/20 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -left-6 -bottom-6 h-24 w-24 rounded-full bg-accent/20 blur-3xl" />
            </div>
          </div>

          {/* Tabbed skills */}
          <div className="relative">
            <Tabs tabs={tabs} value={tab} onChange={(k) => setTab(k as any)} />

            {/* Legend */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-white/70">
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-emerald-200/90">Core {counts.core}</span>
              <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-sky-200/90">Used {counts.used}</span>
              <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 text-violet-200/90">Exploring {counts.exploring}</span>
              <span className="ml-auto text-xs text-white/50">Total {counts.total}</span>
            </div>

            <div className="mt-4 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="list">
              {skills[tab].map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                  whileHover={{ y: -2 }}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-primary/40"
                  role="listitem"
                >
                  <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 blur-2xl transition group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/10 p-1 text-xs font-semibold text-white/80">
                          {(() => {
                            const { url, alt, fallback } = iconPathFor(s);
                            return (
                              <img
                                src={url}
                                alt={`${alt} icon`}
                                loading="lazy"
                                decoding="async"
                                onError={(e) => { if (fallback) (e.currentTarget as HTMLImageElement).src = fallback; }}
                              />
                            );
                          })()}
                        </div>
                      <p className="font-medium text-white/90 truncate">{s}</p>
                    </div>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] ${statusStyle[status[normalize(s)] || 'Core']}`}>
                      {status[normalize(s)] || 'Core'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* background accent */}
            <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/15 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};
