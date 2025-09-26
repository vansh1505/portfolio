import React from 'react';
import { Mail, Download, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { Socials } from '../components/Socials';
import { ShimmerButton } from '../components/ShimmerButton';
import { profile } from '../lib/profile';

export const Contact: React.FC = () => {
  const email = profile.email;
  const resumeUrl = profile.resumeUrl;

  return (
    <section id="contact" className="scroll-mt-24 pb-20">
      <div className="relative mx-auto max-w-5xl">
        {/* Glow backdrop */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/20 via-cyan-400/20 to-purple-400/10 blur-3xl" />
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-5">
          {/* CTA card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.03] md:col-span-3">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
            <div className="p-6 md:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <MessageSquare className="h-3.5 w-3.5" />
                Let’s build something — personal portfolio
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Let’s talk</h2>
              <p className="mt-2 max-w-xl text-white/70">
                Open to full‑stack roles, internships, and collaborations. Prefer fast teams, strong product
                thinking, and clean engineering.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ShimmerButton href={`mailto:${email}`} className="group">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                  <ArrowRight className="h-4 w-4 opacity-70 transition group-hover:translate-x-0.5" />
                  </span>
                </ShimmerButton>
                <a
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="h-4 w-4" /> Resume
                </a>
              </div>
            </div>
          </div>

          {/* Social / direct */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:col-span-2">
            <div className="text-sm text-white/60">Also on</div>
            <div className="mt-3">
              <Socials />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 text-sm">
              <a className="group inline-flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10" href={`mailto:${email}`}>
                <span className="inline-flex items-center gap-2 text-white/80"><Mail className="h-4 w-4" /> {email}</span>
                <ArrowRight className="h-4 w-4 opacity-60 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-white/50">© {new Date().getFullYear()} Vansh</div>
      </div>
    </section>
  );
};
