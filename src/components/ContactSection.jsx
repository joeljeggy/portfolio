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
    <section id="contact" className="bg-silk text-board">
      <div className="px-4 sm:px-6 pt-10 sm:pt-14">
        <p className="text-board/70 max-w-[48ch]">Email is the quickest way to reach me, whether it's about a role or something on this page.</p>
        <a href={`mailto:${p.email}`} className="group mt-4 block cond font-extrabold uppercase leading-[0.85] text-[13.5vw] sm:text-[11vw] break-all hover:text-pad transition-colors">
          Let's talk
        </a>
      </div>
      <div className="mt-8 grid sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-board/25 border-t border-board/25 text-[15px]">
        <a href={`mailto:${p.email}`} className="px-4 sm:px-6 py-4 hover:bg-pad transition-colors break-all">{p.email}</a>
        <button onClick={copy} className="text-left px-4 sm:px-6 py-4 hover:bg-pad transition-colors">{copied ? 'Copied' : 'Copy address'}</button>
        <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="px-4 sm:px-6 py-4 hover:bg-pad transition-colors">{p.phone}</a>
        <div className="grid grid-cols-3 divide-x divide-board/25">
          <a href={p.github} target="_blank" rel="noreferrer" className="px-3 sm:px-4 py-4 hover:bg-pad transition-colors">GitHub</a>
          <a href={p.linkedin} target="_blank" rel="noreferrer" className="px-3 sm:px-4 py-4 hover:bg-pad transition-colors">LinkedIn</a>
          <a href={p.leetcode} target="_blank" rel="noreferrer" className="px-3 sm:px-4 py-4 hover:bg-pad transition-colors">LeetCode</a>
        </div>
      </div>
    </section>
  );
}
