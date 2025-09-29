import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export type SectionId =
  | 'hero'
  | 'about'
  | 'roles'
  | 'skills'
  | 'stats'
  | 'projects'
  | 'education'
  | 'achievements'
  | 'goals'
  | 'contact';
