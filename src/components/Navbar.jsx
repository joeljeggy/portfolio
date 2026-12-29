import React from 'react';

const links = [
  { name: 'Work', id: 'work' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onNavigate }) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.06] bg-board/60 backdrop-blur-xl">
      <div className="page flex items-center justify-between h-14">
        <button onClick={() => onNavigate('top')} className="flex items-center gap-2.5 text-[15px] font-medium text-silk">
          <span className="grid place-items-center w-7 h-7 rounded-lg bg-silk text-board text-[13px] font-semibold">JJ</span>
          <span className="hidden sm:inline">Joel Jeggy</span>
        </button>
        <nav className="flex items-center gap-1 text-[14px] text-muted">
          {links.map((l) => (
            <button key={l.id} onClick={() => onNavigate(l.id)} className="px-3 py-1.5 rounded-lg hover:text-silk hover:bg-white/[0.06] transition-colors">
              {l.name}
            </button>
          ))}
          <a href="mailto:joeljeggy@gmail.com" className="ml-1 sm:ml-2 px-3.5 py-1.5 rounded-lg bg-silk text-board font-medium hover:bg-white/90 transition-colors">Email</a>
        </nav>
      </div>
    </header>
  );
}
