import React from 'react';
import { Trophy, Medal, Award, Crown } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';
import { MarqueeChips } from '../components/MarqueeChips';

const awards = [
  {
    title: 'Leadership',
    highlight: 'Club Coordinator, Web Development Club',
    detail: 'Led initiatives for web development club under Galgotias Tech Council: mentoring, reviews, and shipping real projects.',
    icon: Award,
    image: '/1.jpg',
  },
  {
    title: 'WebWars Hackathon',
    highlight: '2nd Place (ICCSAI website)',
    detail: 'Shipped a high-performance, accessible conference site with premium UI and smooth motion.',
    icon: Medal,
    image: '/webwars.png',
  },
  {
    title: 'Tech Team Lead',
    highlight: 'Galgotias Tech Conclave 2025',
    detail: 'Led the tech team for Galgotias Tech Conclave 2025, managing website, registrations, and event tech.',
    icon: Crown,
    image: '/techconclave.png',
  },
  {
    title: 'Galgotias Tech Council',
    highlight: "Built Tech Council's website",
    detail: 'Developed and maintained the official website for Galgotias Tech Council, enhancing online presence and user engagement.',
    icon: Award,
    image: '/gtcw.png',
  },
  {
    title: 'SIH Pre‑Qualifiers',
    highlight: 'Top 85 / 300+ teams',
    detail: 'Advanced to top ranks with a robust, AI‑forward product approach and clean engineering.',
    icon: Trophy,
    image: '/sih.jpg',
  },
  {
    title: 'NASA Space Apps',
    highlight: 'Nasa Space Apps Challenge 2024',
    detail: 'Participated in NASA Space Apps Challenge 2024, contributing to innovative solutions for global challenges.',
    icon: Award,
    image: '/nasa.png',
  }
];

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="scroll-mt-24 pb-24 sm:pb-12">
      <div className="relative mx-auto max-w-6xl px-3 sm:px-4">
        {/* Spotlight backdrop */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/30 via-cyan-400/20 to-purple-400/20 blur-3xl" />
        </div>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-primary">
            <Crown className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Achievements</h2>
            <p className="text-sm text-white/60">Highlight reel — wins, ranks, and leadership</p>
          </div>
        </div>

        {/* Hero ribbon */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03]">
          <div className="relative grid items-center gap-5 p-4 sm:p-6 md:grid-cols-3 md:p-8">
            <div className="min-w-0 md:col-span-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <Trophy className="h-3.5 w-3.5 text-amber-300" />
                Main highlight of my portfolio
              </div>
              <h3 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl">
                Building, shipping, and winning with premium UX and solid engineering
              </h3>
              <p className="mt-2 max-w-2xl text-white/70">
                From hackathons to leadership — here are the moments that matter. Crisp delivery, clean code,
                and an eye for product.
              </p>
              <div className="mt-4 overflow-hidden">
                <MarqueeChips
                  items={[
                    'SIH Top 85',
                    'WebWars 2nd',
                    'Galgotias Tech Council',
                    'Web Dev Club Lead',
                    'Product Thinking',
                  ]}
                  speed={24}
                />
              </div>
            </div>
            <div className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-1">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-2xl font-semibold">
                  <span className="text-amber-300">Led 100+ </span>
                  <span className="text-white/60 text-base">Members</span>
                </div>
                <p className="mt-1 text-xs text-white/60">Web Development Club, GTC</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-2xl font-semibold">
                  <span className="text-emerald-300">2nd</span>
                  <span className="text-white/60 text-base">place</span>
                </div>
                <p className="mt-1 text-xs text-white/60">WebWars 2025, IEEE Galgotias University</p>
              </div>
            </div>
          </div>
        </div>

        {/* Awards grid */}
        <div className="mt-6 grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
          {awards.map((a) => (
            <TiltCard key={a.title} intensity={12} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
              <div className="relative">
                <img src={a.image} alt={a.title} loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover transition will-change-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs backdrop-blur">
                  <a.icon className="h-4 w-4 text-amber-300" />
                  <span className="text-white/80">{a.title}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-sm text-white/60">{a.highlight}</div>
                <div className="mt-1 font-medium">{a.detail}</div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
