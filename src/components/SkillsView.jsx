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
    <section id="skills" className="border-t border-rule">
      <div className="page py-14 sm:py-20">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">What I work with</h2>
        <dl className="mt-4 divide-y divide-rule">
          {groups.map(([label, list]) => (
            <div key={label} className="py-5 grid gap-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-10">
              <dt className="text-muted">{label}</dt>
              <dd className="text-ink/90">{list.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
