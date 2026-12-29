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
    <section id="skills" className="border-b border-trace">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-trace">
        {groups.map(([label, list]) => (
          <div key={label} className="p-4 sm:p-6 sm:border-b lg:border-b-0 border-trace">
            <h3 className="font-mono text-[13px] text-muted">{label}</h3>
            <ul className="mt-3 space-y-1 text-[17px]">
              {list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
