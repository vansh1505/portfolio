import React from 'react';
import { CalendarCheck, Rocket, Brain, Boxes } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

type Milestone = {
  title: string;
  meta?: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
};
const milestones: Milestone[] = [
  {
    title: 'Placement‑ready full‑stack role',
    meta: 'Q4 2025',
    detail: 'Targeting SaaS teams: React/Next.js + Node with strong product ownership.',
    icon: Rocket,
  },
  {
    title: 'Case studies + live demos',
    detail: 'Polished write‑ups and interactive demos that show product thinking.',
    icon: CalendarCheck,
  },
  {
    title: 'AI integrations in projects',
    detail: 'LLM features: retrieval, tools, and evals with solid UX and metrics.',
    icon: Brain,
  },
  {
    title: 'System design depth',
    meta: 'Scaling & reliability',
    detail: 'Queueing, caching, observability; align with production SLOs.',
    icon: Boxes,
  },
];

export const Goals: React.FC = () => {
  return (
    <section id="goals" className="scroll-mt-24">
      <div className="relative mx-auto max-w-6xl">
        {/* Backdrop */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]">
          <div className="absolute -top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/20 via-cyan-400/20 to-purple-400/10 blur-3xl" />
        </div>

        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Goals</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>
            <p className="text-sm text-white/60">What I'm building towards</p>

        {/* Quote */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6">
  <blockquote className="text-lg italic leading-relaxed text-white/80">
    “Build impactful projects, learn continuously, and create tools that make life easier for others.”
  </blockquote>
  <div className="mt-2 text-sm text-white/50">— Vansh Sharma</div>
</div>


        {/* Milestones grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <TiltCard key={m.title} intensity={8} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                  <m.icon className="h-4 w-4 text-emerald-300" />
                </div>
                <div>
                  {m.meta && <div className="text-xs text-white/60">{m.meta}</div>}
                  <div className="mt-0.5 font-medium">{m.title}</div>
                </div>
              </div>
              <p className="mt-3 text-sm text-white/70">{m.detail}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
