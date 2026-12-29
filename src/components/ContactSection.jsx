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
    <section id="contact" className="bg-deep border-t border-rule">
      <div className="page py-16 sm:py-24">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">Get in touch</h2>
        <p className="mt-3 text-muted max-w-[56ch]">
          Email is the quickest way to reach me, whether it's about a role or something on this page.
        </p>
        <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-3">
          <a
            href={`mailto:${p.email}`}
            className="font-display font-bold text-2xl sm:text-4xl text-ink underline decoration-accent decoration-2 underline-offset-[6px] break-all"
          >
            {p.email}
          </a>
          <button onClick={copy} className="text-[15px] text-muted hover:text-ink transition-colors py-2">
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <li><a href={`tel:${p.phone.replace(/\s/g, '')}`} className="link">{p.phone}</a></li>
          <li><a href={p.github} target="_blank" rel="noreferrer" className="link">GitHub</a></li>
          <li><a href={p.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a></li>
          <li><a href={p.leetcode} target="_blank" rel="noreferrer" className="link">LeetCode</a></li>
        </ul>
      </div>
    </section>
  );
}
