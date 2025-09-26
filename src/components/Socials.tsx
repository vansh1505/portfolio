import React from 'react';
import { Github, Instagram, Linkedin } from 'lucide-react';
import { profile } from '../lib/profile';

export const Socials: React.FC = () => (
  <div className="flex items-center gap-3">
    <a className="text-white/70 hover:text-white" href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
      <Github className="h-5 w-5" />
    </a>
    <a className="text-white/70 hover:text-white" href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <Linkedin className="h-5 w-5" />
    </a>
    <a className="text-white/70 hover:text-white" href={profile.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
      <Instagram className="h-5 w-5" />
    </a>
  </div>
);
