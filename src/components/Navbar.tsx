import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link as ScrollLink } from './ScrollLink';
import { ScrollProgress } from './ScrollProgress';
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
} from 'lucide-react';

const links: { id: SectionId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'hero', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'roles', label: 'Roles', Icon: Briefcase },
  { id: 'skills', label: 'Skills', Icon: Wrench },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'education', label: 'Education', Icon: GraduationCap },
  { id: 'achievements', label: 'Achievements', Icon: Trophy },
  { id: 'goals', label: 'Goals', Icon: Target },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export const Navbar: React.FC = () => {
  const [active, setActive] = useState<SectionId>('hero');
  const [hover, setHover] = useState<number | null>(null);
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
      <ScrollProgress />
      {/* Icon dock: top-right horizontal */}
      <div className="container-px relative mx-auto">
        <motion.nav
          className="pointer-events-auto fixed right-3 top-3 select-none"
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
      </div>
    </header>
  );
};
