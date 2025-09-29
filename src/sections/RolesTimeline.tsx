import React from 'react';
import { CalendarDays, Trophy, Users, Calendar, Presentation, Code, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

type Role = {
  title: string;
  time: string;
  description: string;
  tags?: string[];
  icon?: React.ReactNode;
};

const roles: Role[] = [
  {
    title: 'Coordinator — Web Development Club, Tech Council',
    time: 'July 2024 - June 2025',
    description: 'Led initiatives, mentored peers, and organized events and workshops to upskill the tech community.',
    tags: ['Leadership', 'Mentorship', 'Community'],
    icon: <Users className="h-4 w-4" />,
  },
  {
    title: 'Tech Team Lead — Galgotias University Tech Conclave 2025',
    time: 'December 2024 - March 2025',
    description: 'Led the tech team for the annual technical fest, managing website, registrations, and all event technology.',
    tags: ['Leadership', 'Event Management', 'Technical Coordination'],
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    title: 'Tech Exhibition Lead — Web Development Club, GTC',
    time: 'November 2024',
    description: 'Led the club desk at the Tech Exhibition, pitching projects to delegates from NTU and coordinating the team.',
    tags: ['Leadership', 'Innovation', 'Event Management', 'Technical Demonstration'],
    icon: <Presentation className="h-4 w-4" />,
  },
  {
    title: 'Founder & Full-Stack Developer — UniPlace',
    time: 'July 2025 - Present',
    description: 'Built UniPlace, a campus placement management SaaS platform, enabling ERP data sync, eligibility filtering, resume uploads, applications tracking, and company shortlisting for end-to-end placement automation.',
    tags: ['Full-Stack Development', 'SaaS', 'Automation'],
    icon: <Code className="h-4 w-4" />,
  },
  {
    title: 'Smart India Hackathon 2024 Prequalifiers — MuseumMate',
    time: 'September 2024',
    description: 'Developed AI-powered trip planning and museum exploration chatbot with robust API integrations.',
    tags: ['AI', 'Integrations'],
    icon: <Bot className="h-4 w-4" />,
  },
  {
    title: 'WebWars Hackathon — 2nd Place (ICCSAI 2025)',
    time: 'March 2025',
    description: 'Delivered a high-performance conference website with clean UX and accessibility-first design.',
    tags: ['Performance', 'Accessibility'],
    icon: <Trophy className="h-4 w-4" />,
  },
];

export const RolesTimeline: React.FC = () => {
  return (
    <section id="roles" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Roles & Highlights</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <CalendarDays className="h-4 w-4 text-primary-400" /> Track record of shipping and leading
          </div>
        </div>

        <div className="relative mt-10 grid gap-8 md:grid-cols-2">
          {/* Gradient timeline spine */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 rounded md:block" style={{
            background:
              'linear-gradient(180deg, rgba(124,58,237,0), rgba(124,58,237,0.6), rgba(34,211,238,0))',
          }} />

          {roles.map((r, i) => {
            const isLeft = i % 2 === 0;
            const sideClasses = isLeft ? 'md:pr-10 md:text-right' : 'md:pl-10';
            const markerPos = isLeft ? 'md:right-[-7px]' : 'md:left-[-7px]';
            const initial = { opacity: 0, y: 16 };
            const animate = { opacity: 1, y: 0 };
            const delay = 0.05 + i * 0.06;
            return (
              <motion.div
                key={i}
                initial={initial}
                whileInView={animate}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay }}
                className={sideClasses}
              >
                <div className={`relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/40 via-white/10 to-accent/40`}
                >
                  <div className="rounded-2xl bg-[#0F0F14] p-5">
                    <div className="flex items-center justify-between text-xs text-white/60">
                      <span className="inline-flex items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70">{r.time}</span>
                      </span>
                      <span className="text-white/50">{r.icon}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">{r.title}</h3>
                    <p className="mt-2 text-white/70">{r.description}</p>
                    {r.tags && (
                      <div className={`mt-3 flex flex-wrap gap-2 ${isLeft ? 'justify-end md:justify-end' : ''}`}>
                        {r.tags.map((t) => (
                          <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
