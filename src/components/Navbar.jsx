import React from 'react';

const links = [
  { name: 'Work', id: 'work' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onNavigate }) {
  return (
    <header className="fixed top-3 inset-x-0 z-40 px-3">
      <div className="mx-auto max-w-page flex items-center justify-between rounded-full bg-deep/75 backdrop-blur-md border border-trace/60 pl-5 pr-2 h-12 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]">
        <button onClick={() => onNavigate('top')} className="font-display font-bold text-[15px] tracking-tight text-silk">
          joel jeggy
        </button>
        <nav className="flex items-center gap-1 text-[15px]">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className="px-3 sm:px-4 py-1.5 rounded-full text-muted hover:text-silk hover:bg-raised transition-colors"
            >
              {l.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
