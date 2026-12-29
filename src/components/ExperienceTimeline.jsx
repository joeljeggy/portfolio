import React from 'react';
import { portfolioData } from '../data/portfolioData';

// A vertical trace with a via at each entry: this content is a real sequence.
function Timeline({ items }) {
  return (
    <ol className="relative mt-8 border-l border-trace ml-2">
      {items.map((e) => (
        <li key={e.title} className="relative pl-8 pb-10 last:pb-0">
          <span className="absolute -left-[6px] top-2 w-[11px] h-[11px] rounded-full bg-board border-2 border-pad" aria-hidden="true" />
          <p className="text-[15px] text-pad">{e.when}</p>
          <h3 className="mt-1 font-semibold tracking-tight text-xl sm:text-2xl leading-snug text-silk">{e.title}</h3>
          <p className="text-muted">{e.where}</p>
          {e.details && <p className="mt-2 text-silk/85 max-w-[60ch]">{e.details}</p>}
        </li>
      ))}
    </ol>
  );
}

export default function ExperienceTimeline() {
  const { experience, education } = portfolioData;
  const items = [
    ...experience.map((e) => ({ when: e.period, title: e.role, where: e.institution, details: e.details })),
    ...education.map((e) => ({ when: e.period, title: e.degree, where: e.institution, details: e.details })),
  ];
  return (
    <section id="experience" className="border-y border-white/[0.06] bg-deep">
      <div className="page py-16 sm:py-24 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <h2 className="font-semibold tracking-[-0.035em] text-4xl sm:text-5xl text-silk">Experience and education</h2>
          <p className="mt-4 text-muted max-w-[40ch]">Hackathons, mentoring and the degree I'm finishing.</p>
        </div>
        <Timeline items={items} />
      </div>
    </section>
  );
}
