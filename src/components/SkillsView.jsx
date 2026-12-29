import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function SkillsView() {
  const { skills } = portfolioData;
  const groups = [
    ['Languages', skills.programming],
    ['AI and retrieval', skills.ai],
    ['Backend', skills.backend],
    ['Embedded', skills.embedded],
    ['Tools', skills.tools],
  ];

  return (
    <section id="skills" className="page py-16 sm:py-24">
      <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-silk">What I work with</h2>
      <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(([label, list]) => (
          <div key={label}>
            <h3 className="font-sans font-semibold text-pad">{label}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {list.map((item) => (
                <li key={item} className="rounded-full bg-raised border border-trace/70 px-3.5 py-1.5 text-[15px] text-silk/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
