import React from 'react';
import LocalTime from './LocalTime';

const links = [
  { name: 'Work', id: 'work' },
  { name: 'About', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onNavigate }) {
  return (
    <header className="sticky top-0 z-40 bg-board border-b border-trace">
      <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)] divide-x divide-trace h-12 sm:h-14 text-[14px] sm:text-[15px]">
        <button onClick={() => onNavigate('top')} className="px-4 sm:px-6 text-left font-extrabold tracking-tight hover:bg-silk hover:text-board transition-colors">
          JJ<span className="hidden sm:inline font-normal"> / Joel Jeggy</span>
        </button>
        <nav className="grid grid-cols-3 divide-x divide-trace">
          {links.map((l) => (
            <button key={l.id} onClick={() => onNavigate(l.id)} className="hover:bg-silk hover:text-board transition-colors">
              {l.name}
            </button>
          ))}
        </nav>
        <p className="hidden sm:flex items-center justify-between gap-3 px-6 text-muted">
          <span>Aluva, Kerala</span>
          <span className="text-silk"><LocalTime /> IST</span>
        </p>
        <p className="sm:hidden flex items-center px-4 text-silk text-[13px]"><LocalTime /></p>
      </div>
    </header>
  );
}
