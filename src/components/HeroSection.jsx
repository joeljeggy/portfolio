import React from 'react';
import Aurora from './effects/Aurora';
import { portfolioData } from '../data/portfolioData';

export default function HeroSection({ onNavigate }) {
  const p = portfolioData.personal;
  return (
    <section id="top" className="relative isolate">
      <Aurora className="-z-10" />
      <div className="page pt-32 pb-20 sm:pt-44 sm:pb-28 text-center flex flex-col items-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur px-3.5 py-1.5 text-[14px] text-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" aria-hidden="true" />
          Final-year CS student in Kerala
        </p>
        <h1 className="mt-7 pb-[0.12em] font-semibold tracking-[-0.045em] leading-[0.95] text-[56px] sm:text-[96px] lg:text-[120px] bg-gradient-to-b from-white via-white to-white/55 bg-clip-text text-transparent">
          Joel Jeggy
        </h1>
        <p className="mt-6 text-xl sm:text-2xl leading-snug text-silk/85 max-w-[34ch]">
          I write software for <span className="font-serif italic text-[1.15em] text-silk">small devices</span> and <span className="font-serif italic text-[1.15em] text-silk">large models</span>.
        </p>
        <p className="mt-4 text-muted max-w-[56ch]">
          ESP32 firmware, computer vision pipelines and memory systems for multi-agent LLMs. Studying Computer Science at Mar Athanasius College of Engineering, Kothamangalam.
        </p>
        <div className="mt-9 flex flex-wrap justify-center items-center gap-3">
          <button onClick={() => onNavigate('work')} className="rounded-xl bg-silk text-board font-medium px-5 py-3 hover:bg-white/90 transition-colors">See my work</button>
          <a href={p.github} target="_blank" rel="noreferrer" className="rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-5 py-3 transition-colors">GitHub</a>
          <a href={p.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-5 py-3 transition-colors">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
