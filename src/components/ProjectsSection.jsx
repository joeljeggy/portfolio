import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

// Numbered index of projects. On devices with a mouse, a screenshot follows the
// pointer while you hover a row; on touch screens the screenshot sits in the row.
export default function ProjectsSection({ onSelectProject }) {
  const { projects } = portfolioData;
  const [hover, setHover] = useState(null);
  const preview = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (preview.current) preview.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section id="work" className="border-b border-trace">
      <div className="grid sm:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] sm:divide-x divide-trace border-b border-trace">
        <h2 className="px-4 sm:px-6 pt-8 pb-2 sm:py-8 cond font-extrabold uppercase text-6xl sm:text-7xl leading-[0.85]">Work</h2>
        <p className="px-4 sm:px-6 pb-8 sm:py-8 self-end text-muted max-w-[60ch]">
          A few things I've built. Each one has a write-up with the problem, how it works and the decisions behind it.
        </p>
      </div>

      <ol onPointerLeave={() => setHover(null)}>
        {projects.map((p, i) => (
          <li key={p.id} className="border-b border-trace last:border-b-0">
            <button
              onClick={() => onSelectProject(p)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p)}
              className="group w-full text-left grid grid-cols-[3rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)] items-center gap-y-3 px-4 sm:px-0 py-5 sm:py-0 hover:bg-silk hover:text-board transition-colors duration-200"
            >
              <span className="font-mono text-[13px] text-muted group-hover:text-board/70 sm:px-6 sm:py-7">{String(i + 1).padStart(2, '0')}</span>
              <span className="sm:px-6 sm:py-7">
                <span className="block cond font-extrabold uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.005em]">{p.title}</span>
                <span className="mt-2 block text-[15px] text-muted group-hover:text-board/70">{p.category}</span>
              </span>
              <span className="col-start-2 sm:col-start-auto sm:px-6 sm:py-7 text-[15px] leading-snug text-muted group-hover:text-board/80">
                {p.subtitle}
              </span>
              <img src={p.image} alt="" loading="lazy" decoding="async" className="sm:hidden col-start-2 w-full aspect-[16/9] object-cover object-left-top border border-trace" />
            </button>
          </li>
        ))}
      </ol>

      <div className="grid sm:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] sm:divide-x divide-trace border-t border-trace bg-deep">
        <p className="px-4 sm:px-6 pt-6 sm:py-6 font-mono text-[13px] text-pad">Right now</p>
        <p className="px-4 sm:px-6 pb-6 pt-2 sm:py-6 text-lg sm:text-xl tracking-tight leading-snug max-w-[56ch]">{portfolioData.currentFocus[0]}</p>
      </div>

      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 w-[340px] border border-trace bg-board shadow-[8px_8px_0_0_#0e0e0e] transition-opacity duration-200 hidden sm:block ${hover ? 'opacity-100' : 'opacity-0'}`}
        style={{ transform: `translate(${pos.current.x + 24}px, ${pos.current.y - 120}px)` }}
      >
        {hover && <img src={hover.image} alt="" className="w-full aspect-[16/10] object-cover object-left-top" />}
        {hover && <p className="px-3 py-2 border-t border-trace text-[13px]">Built with {hover.tech.slice(0, 4).join(', ')}</p>}
      </div>
    </section>
  );
}
