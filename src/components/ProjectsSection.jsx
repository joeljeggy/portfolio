import React from 'react';
import SpotlightCard from './effects/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const cardStyle = {
  '--spotlight-card-surface': '#10382d',
  '--spotlight-card-border': 'rgba(157, 188, 174, 0.18)',
  '--spotlight-card-shadow': '0 30px 60px -30px rgba(0, 0, 0, 0.7)',
};

function Card({ project, featured, onOpen }) {
  return (
    <SpotlightCard
      spotlightColor="#e6b94f"
      intensity={0.12}
      spotlightSize={featured ? 420 : 300}
      borderGlow={0.7}
      style={cardStyle}
      className={`rounded-[28px] ${featured ? 'md:col-span-2' : ''}`}
    >
      <div className={`grid gap-0 ${featured ? 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : ''}`}>
        <button
          onClick={() => onOpen(project)}
          className={`block overflow-hidden bg-deep ${featured ? 'aspect-[16/10] md:aspect-auto md:min-h-[360px]' : 'aspect-[16/9]'}`}
          aria-label={`Read about ${project.title}`}
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </button>
        <div className={`p-6 sm:p-8 flex flex-col ${featured ? 'md:justify-center' : ''}`}>
          <p className="text-[15px] text-pad">{project.category}</p>
          <h3 className={`mt-2 font-display font-bold leading-tight text-silk ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
            {project.title}
          </h3>
          <p className="mt-3 text-silk/85">{project.subtitle}</p>
          <p className="mt-3 text-[15px] text-muted">Built with {project.tech.slice(0, featured ? 7 : 5).join(', ')}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-[15px]">
            <button
              onClick={() => onOpen(project)}
              className="rounded-full bg-silk text-deep font-semibold px-5 py-2 hover:bg-pad transition-colors"
            >
              Read the write-up
            </button>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">Code</a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">Live demo</a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [first, ...rest] = portfolioData.projects;
  return (
    <section id="work" className="page py-16 sm:py-24">
      <div className="max-w-[56ch] mb-10 sm:mb-14">
        <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-silk">Selected work</h2>
        <p className="mt-4 text-muted">
          A few things I've built. Each one has a write-up with the problem, how it works and the decisions behind it.
        </p>
      </div>
      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        <Card project={first} featured onOpen={onSelectProject} />
        {rest.map((p) => (
          <Card key={p.id} project={p} onOpen={onSelectProject} />
        ))}
        <div className="rounded-[28px] border border-dashed border-trace p-6 sm:p-8 flex flex-col justify-center">
          <p className="text-[15px] text-pad">Right now</p>
          <p className="mt-2 text-silk/90 text-lg leading-snug">{portfolioData.currentFocus[0]}</p>
        </div>
      </div>
    </section>
  );
}
