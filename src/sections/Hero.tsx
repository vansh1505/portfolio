import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link as ScrollLink } from '../components/ScrollLink';
import { Aurora } from '../components/Aurora';
import { MarqueeChips } from '../components/MarqueeChips';
import { ShimmerButton } from '../components/ShimmerButton';

export const Hero: React.FC = () => {
  return (
    
    <section id="hero" className="relative z-0 pt-20 md:pt-28">
        {/* Fixed, subtle background image with bottom fade */}
          <div className="absolute h-full w-full bg-[url('/hero.jpeg')] bg-cover bg-center bg-fixed opacity-10" />
      {/* <Aurora /> */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted ring-1 ring-white/10"
        >
          <span className="h-2 w-2 rounded-full bg-primary-500 shadow-glow" />
          Open to full‑stack roles & collaborations
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl [text-shadow:0_6px_30px_rgba(124,58,237,0.25)]"
        >
          Vansh
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-lg text-muted"
        >
          MERN Stack Developer | Engineering Student | Tech Enthusiast
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-white/60"
        >
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Top 2 at WebWars</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">SIH Participant</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">GTC Web Dev Club Coordinator</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <ShimmerButton href="#projects" className="group">
            View Projects
          </ShimmerButton>
          <ScrollLink
            to="contact"
            className="rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
          >
            Contact <ArrowRight className="ml-2 inline h-4 w-4" />
          </ScrollLink>
        </motion.div>

        <MarqueeChips />
      </div>
    </section>
  );
};
