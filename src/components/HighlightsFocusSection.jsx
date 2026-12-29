import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function HighlightsFocusSection() {
  return (
    <section className="page pb-14 sm:pb-20">
      <div className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-10">
        <h2 className="font-display font-bold text-lg text-ink">Right now</h2>
        <p className="text-ink/90 max-w-[62ch]">
          <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2 align-middle" aria-hidden="true" />
          {portfolioData.currentFocus[0]}
        </p>
      </div>
    </section>
  );
}
