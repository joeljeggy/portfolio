import React from 'react';
import SpotlightCard from './effects/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

function Tile({ project, big, onOpen }) {
  return (
    <SpotlightCard
      spotlightColor="rgba(196, 181, 253, 0.14)"
      className={`group rounded-2xl border border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16] transition-colors ${big ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <div className="flex flex-col h-full">
        <div className={`p-6 sm:p-7 ${big ? 'sm:p-9' : ''}`}>
          <p className="text-[13px] text-pad">{project.category}</p>
          <h3 className={`mt-2 font-semibold tracking-tight text-silk ${big ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>{project.title}</h3>
          <p className={`mt-2 text-muted ${big ? 'text-lg max-w-[46ch]' : ''}`}>{project.subtitle}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
            <button onClick={() => onOpen(project)} className="text-silk font-medium hover:text-pad transition-colors">Read the write-up</button>
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-silk transition-colors">Code</a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-silk transition-colors">Live demo</a>}
          </div>
        </div>
        <button
          onClick={() => onOpen(project)}
          aria-label={`Read about ${project.title}`}
          className={`mt-auto mx-6 sm:mx-7 ${big ? 'sm:mx-9 md:flex-1 md:relative md:min-h-[260px]' : ''} overflow-hidden rounded-t-xl border border-b-0 border-white/[0.08] bg-deep`}
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className={`w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02] ${big ? 'aspect-[16/10] md:aspect-auto md:absolute md:inset-0 md:h-full' : 'aspect-[16/9]'}`}
          />
        </button>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [first, ...rest] = portfolioData.projects;
  return (
    <section id="work" className="page py-16 sm:py-24">
      <div className="text-center max-w-[52ch] mx-auto mb-12 sm:mb-16">
        <h2 className="font-semibold tracking-[-0.035em] text-4xl sm:text-6xl text-silk">
          Selected <span className="font-serif italic font-normal">work</span>
        </h2>
        <p className="mt-4 text-muted">A few things I've built. Each one has a write-up with the problem, how it works and the decisions behind it.</p>
      </div>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        <Tile project={first} big onOpen={onSelectProject} />
        {rest.map((p) => <Tile key={p.id} project={p} onOpen={onSelectProject} />)}
        <div className="md:col-span-2 rounded-2xl border border-dashed border-white/[0.12] p-6 sm:p-9 flex flex-col justify-center">
          <p className="text-[13px] text-[#34d399]">Right now</p>
          <p className="mt-2 text-xl sm:text-2xl tracking-tight text-silk/90 leading-snug max-w-[40ch]">{portfolioData.currentFocus[0]}</p>
        </div>
      </div>
    </section>
  );
}
