import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const p = portfolioData.personal;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked; the address is visible anyway */
    }
  };

  return (
    <section id="contact" className="page pb-16 sm:pb-24">
      <div className="rounded-[32px] bg-pad text-deep px-6 py-12 sm:px-14 sm:py-16">
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.02]">Let's talk</h2>
        <p className="mt-4 text-deep/80 text-lg max-w-[48ch]">
          Email is the quickest way to reach me, whether it's about a role or something on this page.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${p.email}`} className="rounded-full bg-deep text-silk font-semibold px-6 py-3 hover:bg-board transition-colors break-all">
            {p.email}
          </a>
          <button onClick={copy} className="rounded-full border-2 border-deep/30 hover:border-deep px-5 py-2.5 font-semibold transition-colors">
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <li><a href={`tel:${p.phone.replace(/\s/g, '')}`} className="underline decoration-deep/30 hover:decoration-deep underline-offset-4">{p.phone}</a></li>
          <li><a href={p.github} target="_blank" rel="noreferrer" className="underline decoration-deep/30 hover:decoration-deep underline-offset-4">GitHub</a></li>
          <li><a href={p.linkedin} target="_blank" rel="noreferrer" className="underline decoration-deep/30 hover:decoration-deep underline-offset-4">LinkedIn</a></li>
          <li><a href={p.leetcode} target="_blank" rel="noreferrer" className="underline decoration-deep/30 hover:decoration-deep underline-offset-4">LeetCode</a></li>
        </ul>
      </div>
    </section>
  );
}
