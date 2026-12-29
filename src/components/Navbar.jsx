import React from 'react';
import { portfolioData } from '../data/portfolioData';

const links = [
  { name: 'Work', id: 'work' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onNavigate }) {
  return (
    <header className="sticky top-0 z-40 bg-night/90 backdrop-blur border-b border-rule">
      <div className="page flex items-center justify-between h-14 sm:h-16">
        <button onClick={() => onNavigate('top')} className="font-display font-bold text-ink text-base">
          {portfolioData.personal.name}
        </button>
        <nav className="flex items-center gap-5 sm:gap-7 text-[15px] text-muted">
          {links.map((l) => (
            <button key={l.id} onClick={() => onNavigate(l.id)} className="hover:text-ink transition-colors py-2">
              {l.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
