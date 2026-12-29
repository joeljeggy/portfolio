import React from 'react';
import { portfolioData } from '../data/portfolioData';

function Row({ when, title, where, details }) {
  return (
    <li className="py-6 grid gap-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-10">
      <p className="text-sm text-muted sm:pt-1">{when}</p>
      <div>
        <h3 className="font-display font-bold text-xl text-ink leading-snug">{title}</h3>
        <p className="text-muted">{where}</p>
        {details && <p className="mt-2 text-ink/90 max-w-[62ch]">{details}</p>}
      </div>
    </li>
  );
}

export default function ExperienceTimeline() {
  const { experience, education } = portfolioData;
  return (
    <section id="experience" className="border-t border-rule">
      <div className="page py-14 sm:py-20 space-y-12">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">Experience</h2>
          <ul className="mt-4 divide-y divide-rule">
            {experience.map((e) => (
              <Row key={e.role} when={e.period} title={e.role} where={e.institution} details={e.details} />
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">Education</h2>
          <ul className="mt-4 divide-y divide-rule">
            {education.map((e) => (
              <Row key={e.degree} when={e.period} title={e.degree} where={e.institution} details={e.details} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
