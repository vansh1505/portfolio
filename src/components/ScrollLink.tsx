import React from 'react';
import { SectionId } from '../lib/utils';
import { useLenis } from '../providers/LenisProvider';

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> & {
  to: SectionId;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export const Link: React.FC<Props> = ({ to, onClick, ...props }) => {
  const lenis = useLenis();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(to);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onClick?.(e);
  };
  return <a href={`#${to}`} onClick={handleClick} {...props} />;
};
