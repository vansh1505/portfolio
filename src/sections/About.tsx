import React from 'react';
import { BadgeCheck, GraduationCap, Cpu, Rocket, Layers, Shield } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">About</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Left: Story + Value props */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/40 via-white/10 to-accent/40">
            <div className="rounded-2xl bg-[#0F0F14] p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-primary-500 shadow-glow" />
                Building scalable MERN apps with clear architecture
              </div>
              <p className="mt-4 text-white/80 leading-7">
                I’m a pre-final B.Tech CSE student at Galgotias University, Greater Noida. With strong
                frontend skills in React, Next.js, and Tailwind CSS—and growing backend expertise in
                Node.js, Express, and MongoDB—I build full‑stack products with clean architecture and
                real‑world scalability. I have hands‑on experience with authentication, JWT, and API
                integrations.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <BadgeCheck className="mt-[2px] h-4 w-4 text-primary-400" /> Clean, modular code with DX in mind
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="mt-[2px] h-4 w-4 text-primary-400" /> Production‑ready patterns: auth, role‑based flows, API design
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="mt-[2px] h-4 w-4 text-primary-400" /> Focus on performance, accessibility, and smooth UX
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {['React', 'Next.js', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vercel'].map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick facts grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-primary-400" />
                <div>
                  <p className="text-sm text-white/60">Education</p>
                  <p className="text-white/90">B.Tech CSE, 3rd Year</p>
                  <p className="text-xs text-white/50">Galgotias University</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-primary-400" />
                <div>
                  <p className="text-sm text-white/60">Focus</p>
                  <p className="text-white/90">MERN + Next.js</p>
                  <p className="text-xs text-white/50">SaaS patterns, API design</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Layers className="h-5 w-5 text-primary-400" />
                <div>
                  <p className="text-sm text-white/60">Strengths</p>
                  <p className="text-white/90">Clean architecture</p>
                  <p className="text-xs text-white/50">Modular, scalable code</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Rocket className="h-5 w-5 text-primary-400" />
                <div>
                  <p className="text-sm text-white/60">Currently</p>
                  <p className="text-white/90">UniPlace</p>
                  <p className="text-xs text-white/50">AI/LLM integrations</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-xl p-4 sm:col-span-2">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary-400" />
                <div className="flex-1">
                  <p className="text-sm text-white/60">Highlights</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-white/70">
                    {['Top 2 at WebWars', 'SIH Participant', 'GTC Web Dev Club Coordinator'].map((h) => (
                      <span key={h} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
