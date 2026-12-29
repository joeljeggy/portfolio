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
      <div className="relative isolate overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] px-6 py-14 sm:px-14 sm:py-20 text-center">
        <div aria-hidden="true" className="absolute -z-10 left-1/2 -translate-x-1/2 -bottom-1/2 w-[80%] aspect-square rounded-full bg-[#6d5dfc] opacity-25 blur-[110px]" />
        <h2 className="font-semibold tracking-[-0.035em] text-4xl sm:text-6xl leading-[1.02] text-silk">Let's <span className="font-serif italic font-normal">talk</span></h2>
        <p className="mt-4 text-muted text-lg max-w-[48ch] mx-auto">
          Email is the quickest way to reach me, whether it's about a role or something on this page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
          <a href={`mailto:${p.email}`} className="rounded-xl bg-silk text-board font-medium px-5 py-3 hover:bg-white/90 transition-colors break-all">
            {p.email}
          </a>
          <button onClick={copy} className="rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-5 py-3 transition-colors">
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-muted">
          <li><a href={`tel:${p.phone.replace(/\s/g, '')}`} className="hover:text-silk transition-colors">{p.phone}</a></li>
          <li><a href={p.github} target="_blank" rel="noreferrer" className="hover:text-silk transition-colors">GitHub</a></li>
          <li><a href={p.linkedin} target="_blank" rel="noreferrer" className="hover:text-silk transition-colors">LinkedIn</a></li>
          <li><a href={p.leetcode} target="_blank" rel="noreferrer" className="hover:text-silk transition-colors">LeetCode</a></li>
        </ul>
      </div>
    </section>
  );
}
