import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link as ScrollLink } from './ScrollLink';
import { SectionId } from '../lib/utils';
import { motion } from 'framer-motion';
import {
  Home,
  User,
  Briefcase,
  Wrench,
  FolderKanban,
  GraduationCap,
  Trophy,
  Target,
  Mail,
  MoreHorizontal,
  Activity,
} from 'lucide-react';

const links: { id: SectionId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'hero', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'roles', label: 'Roles', Icon: Briefcase },
  { id: 'skills', label: 'Skills', Icon: Wrench },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'stats', label: 'Stats', Icon: Activity },
  { id: 'education', label: 'Education', Icon: GraduationCap },
  { id: 'achievements', label: 'Achievements', Icon: Trophy },
  { id: 'goals', label: 'Goals', Icon: Target },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export const Navbar: React.FC = () => {
  const [active, setActive] = useState<SectionId>('hero');
  const [hover, setHover] = useState<number | null>(null);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const ids = useMemo(() => links.map((l) => l.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id as SectionId);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0.2, 0.4, 0.6, 0.8] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  const activeIndex = links.findIndex((l) => l.id === active);
  const markerIndex = hover ?? (activeIndex >= 0 ? activeIndex : 0);
  const fallbackLeft = markerIndex * (40 + 8);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [positions, setPositions] = useState<number[]>([]);

  useLayoutEffect(() => {
    const compute = () => {
      if (!containerRef.current) return setPositions([]);
      const containerRect = containerRef.current.getBoundingClientRect();
      const pos = itemRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return Math.max(0, r.left - containerRect.left);
      });
      setPositions(pos);
    };
    compute();
    const onResize = () => compute();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Icon dock: top-right horizontal */}
      <div className="container-px relative mx-auto">
        <motion.nav
          className="pointer-events-auto fixed right-3 top-3 hidden select-none md:block"
          role="navigation"
          aria-label="Primary"
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <motion.div
            ref={containerRef}
            className="group relative overflow-visible rounded-2xl border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl will-change-transform"
          >
            {/* Liquid glow marker */}
            <motion.div
              className="pointer-events-none absolute left-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-xl bg-primary/20 blur-xl"
              animate={{ left: (positions[markerIndex] ?? fallbackLeft) + 2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ left: 0 }}
            />
            <ul className="relative flex items-center gap-3">
              {links.map(({ id, label, Icon }, i) => {
                const isActive = id === active;
                return (
                  <li
                    key={id}
                    ref={(el) => (itemRefs.current[i] = el)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover((h) => (h === i ? null : h))}
                    role="none"
                  >
                    <ScrollLink
                      to={id}
                      className={
                      'group/item relative flex h-11 items-center justify-center gap-0 rounded-xl border px-2.5 py-2 transition will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 group-hover/item:justify-start group-hover/item:gap-2 ' +
                      (isActive
                        ? 'border-white/15 bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.05)]'
                        : 'border-white/10 bg-white/5 text-white/80 hover:bg-white/8 hover:text-white')
                      }
                      aria-label={label}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon className="h-5 w-5 transform transition duration-250 ease-out group-hover/item:-translate-x-0.5 group-hover/item:scale-[1.02]" />
                      <span
                      className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-[max-width,opacity,transform] duration-250 ease-out group-hover/item:translate-x-0.5 group-hover/item:max-w-[140px] group-hover/item:opacity-100"
                      >
                      {label}
                      </span>
                      {/* Active dot */}
                      {isActive && (
                        <span
                          className="pointer-events-none absolute left-1/2 bottom-1 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.8)] group-hover/item:w-3"
                          aria-hidden="true"
                        />
                      )}
                    </ScrollLink>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.nav>

        {/* Mobile bottom dock */}
        <motion.nav
          className="pointer-events-auto fixed inset-x-0 bottom-3 z-50 mx-auto w-[min(92vw,720px)] md:hidden"
          role="navigation"
          aria-label="Primary mobile"
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-2 py-1.5 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] backdrop-blur-xl">
            <ul className="grid grid-cols-5 items-stretch gap-1.5 px-1">
              {(() => {
                const importantIds: SectionId[] = ['hero', 'skills', 'projects', 'contact'];
                const important = links.filter((l) => importantIds.includes(l.id));
                return important.map(({ id, label, Icon }) => {
                  const isActive = id === active;
                  return (
                    <li key={id}>
                      <ScrollLink
                        to={id}
                        className={
                          'flex flex-col items-center justify-center rounded-xl px-2 py-2 text-[11px] transition ' +
                          (isActive
                            ? 'border border-white/15 bg-white/10 text-white'
                            : 'border border-transparent text-white/80 hover:bg-white/5 hover:text-white')
                        }
                        aria-label={label}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="mt-0.5 truncate text-[10px] leading-3">{label}</span>
                        {isActive && (
                          <span
                            className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                            aria-hidden="true"
                          />
                        )}
                      </ScrollLink>
                    </li>
                  );
                });
              })()}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileMoreOpen((v) => !v)}
                  className="flex w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2 py-2 text-[11px] text-white/90 transition hover:bg-white/10"
                  aria-haspopup="dialog"
                  aria-expanded={mobileMoreOpen}
                  aria-controls="mobile-more-menu"
                >
                  <MoreHorizontal className="h-5 w-5" />
                  <span className="mt-0.5 text-[10px] leading-3">More</span>
                </button>
              </li>
            </ul>
          </div>
        </motion.nav>

        {/* Mobile 'More' popover */}
        {mobileMoreOpen && (
          <div className="pointer-events-auto fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" id="mobile-more-menu">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMoreOpen(false)} />
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-3 top-3 mx-auto max-w-[720px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl"
            >
              <div className="max-h-[70vh] overflow-auto" data-lenis-prevent>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {links.map(({ id, label, Icon }) => {
                    const isActive = id === active;
                    return (
                      <li key={id} className="min-w-0">
                        <ScrollLink
                          to={id}
                          onClick={() => setMobileMoreOpen(false)}
                          className={
                            'flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm transition min-w-0 ' +
                            (isActive
                              ? 'border border-white/15 bg-white/10 text-white'
                              : 'border border-white/10 bg-white/5 text-white/80 hover:bg-white/8 hover:text-white')
                          }
                        >
                          <Icon className="h-5 w-5 shrink-0" />
                          <span className="truncate min-w-0 flex-1">{label}</span>
                        </ScrollLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </header>
  );
};
