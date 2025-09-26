import React, { useState } from 'react';
import { Tabs } from '../components/Tabs';
import { CodeXml, Server, Wrench, Languages, Code, Braces, BracesIcon } from 'lucide-react';

const skills = {
  frontend: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
  backend: ['Node.js', 'Express.js', 'MongoDB', 'Supabase'],
  tools: ['Git', 'Vercel', 'Render', 'Firebase', 'Hardhat', 'Solidity (basic)', 'Gemini AI', 'OpenAI API'],
  languages: ['Java (DSA)', 'Python'],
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
];

export const Skills: React.FC = () => {
  const [tab, setTab] = useState<'frontend' | 'backend' | 'tools' | 'languages'>('frontend');
  const tabs = [
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'tools', label: 'Tools' },
    { key: 'languages', label: 'Languages' },
  ];

  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Pillars card */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/40 via-white/10 to-accent/40">
            <div className="rounded-2xl bg-[#0F0F14] p-6">
              <p className="text-white/70">What I optimize for</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {pillars.map((p) => (
                  <div key={p.title} className="glass rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      {p.icon}
                      <div>
                        <p className="font-medium text-white">{p.title}</p>
                        <p className="text-sm text-white/70">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabbed skills */}
          <div>
            <Tabs tabs={tabs} value={tab} onChange={(k) => setTab(k as any)} />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {skills[tab].map((s) => (
                <div key={s} className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-primary/40">
                  <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-0 blur-2xl transition group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white/90">{s}</p>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70">Core</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
