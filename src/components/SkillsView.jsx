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
      <h2 className="font-semibold tracking-[-0.035em] text-4xl sm:text-5xl text-silk">What I work with</h2>
      <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(([label, list]) => (
          <div key={label}>
            <h3 className="font-medium text-[15px] text-muted">{label}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {list.map((item) => (
                <li key={item} className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 text-[14px] text-silk/90">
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
