import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceTimeline() {
  const { experience, education } = portfolioData;
  const items = [
    ...experience.map((e) => ({ when: e.period, title: e.role, where: e.institution, details: e.details })),
    ...education.map((e) => ({ when: e.period, title: e.degree, where: e.institution, details: e.details })),
  ];
  return (
    <section id="experience" className="border-b border-trace">
      <div className="grid sm:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] sm:divide-x divide-trace border-b border-trace">
        <h2 className="px-4 sm:px-6 pt-8 pb-2 sm:py-8 cond font-extrabold uppercase text-6xl sm:text-7xl leading-[0.85]">About</h2>
        <p className="px-4 sm:px-6 pb-8 sm:py-8 self-end text-muted max-w-[60ch]">Hackathons, mentoring and the degree I'm finishing.</p>
      </div>
      <ol className="grid md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-trace">
        {items.map((e) => (
          <li key={e.title} className="p-4 sm:p-6 flex flex-col">
            <p className="font-mono text-[13px] text-pad">{e.when}</p>
            <h3 className="mt-4 text-2xl font-bold tracking-tight leading-tight">{e.title}</h3>
            <p className="mt-1 text-muted">{e.where}</p>
            {e.details && <p className="mt-4 text-[15px] leading-relaxed">{e.details}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
