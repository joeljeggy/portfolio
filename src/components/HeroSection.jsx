import React from 'react';
import PcbTraces from './effects/PcbTraces';
import { portfolioData } from '../data/portfolioData';

export default function HeroSection({ onNavigate }) {
  const p = portfolioData.personal;
  const links = [
    { label: 'GitHub', href: p.github },
    { label: 'LinkedIn', href: p.linkedin },
    { label: 'LeetCode', href: p.leetcode },
  ];

  return (
    <section id="top" className="relative overflow-hidden min-h-[92svh] flex items-end">
      <PcbTraces className="opacity-70 sm:opacity-100 [mask-image:linear-gradient(to_bottom,black_25%,transparent_55%)] sm:[mask-image:linear-gradient(to_right,transparent_8%,black_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-board to-transparent pointer-events-none" aria-hidden="true" />
      <div className="page relative w-full pb-16 sm:pb-24 pt-40">
        <h1 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[60px] sm:text-[88px] lg:text-[112px] text-silk">
          Joel<br />Jeggy
        </h1>
        <p className="mt-8 text-xl sm:text-2xl leading-snug text-silk max-w-[30ch]">
          {p.lead}
        </p>
        <p className="mt-4 text-muted max-w-[52ch]">{p.bio}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('work')}
            className="rounded-full bg-pad text-deep font-semibold px-6 py-3 hover:brightness-110 transition"
          >
            See my work
          </button>
          <a
            href={`mailto:${p.email}`}
            className="rounded-full border border-trace hover:border-pad/70 text-silk px-6 py-3 transition-colors"
          >
            Email me
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:ml-3">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="link text-[15px]">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
