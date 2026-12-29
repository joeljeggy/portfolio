import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function HeroSection() {
  const p = portfolioData.personal;
  const links = [
    { label: 'GitHub', href: p.github },
    { label: 'LinkedIn', href: p.linkedin },
    { label: 'LeetCode', href: p.leetcode },
    { label: 'Email', href: `mailto:${p.email}` },
  ];

  return (
    <section id="top" className="page pt-16 pb-14 sm:pt-28 sm:pb-24">
      <p className="text-muted text-base mb-4">{p.title}</p>
      <h1 className="font-display font-extrabold text-[44px] sm:text-[64px] leading-[1.02] tracking-tight text-ink">
        {p.name}
      </h1>
      <p className="mt-6 text-xl sm:text-2xl leading-snug text-ink max-w-[34ch] sm:max-w-[40ch]">
        {p.lead}
      </p>
      <p className="mt-5 text-muted max-w-[60ch]">{p.bio}</p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="link"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
