import React from 'react';
import { GraduationCap, School } from 'lucide-react';
type Edu = {
  title: string;
  org: string;
  logo?: string;
  period: string;
  score?: string;
  details?: string;
};

const education: Edu[] = [
  {
    title: 'Bachelor of Technology in Computer Science & Engineering',
    org: 'Galgotias University, Greater Noida',
    logo: '/gu.png',
    period: '2023 — Present',
    details: 'Core CS + AI/ML focus, projects in full-stack, AI tooling, and product engineering.',
  },
  {
    title: 'Class XII (CBSE)',
    org: 'Wisdom Public School, Aligarh',
    logo: '/wisdom.png',
    period: '2022-2023',
    details: 'Senior Secondary — PCM, 77%',
  },
];

export const Education: React.FC = () => {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-primary">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
            <p className="text-sm text-white/60">Academic journey and foundations</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {education.map((e) => (
            <div key={e.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                  <img src={e.logo} alt={e.org} className='h-10 w-10 object-contain' />
                </div>
                <div>
                  <div className="text-sm text-white/60">{e.period}</div>
                  <div className="mt-0.5 text-lg font-medium">{e.title}</div>
                  <div className="text-white/70">{e.org}</div>
                </div>
              </div>
              {e.details && <p className="mt-3 text-sm text-white/70">{e.details}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
