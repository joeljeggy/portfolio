import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="work" className="border-t border-rule">
      <div className="page py-14 sm:py-20">
        <div className="max-w-[60ch] mb-10 sm:mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">Selected work</h2>
          <p className="mt-3 text-muted">
            A few things I've built. Each one has a write-up with the problem, how it works and the decisions behind it.
          </p>
        </div>

        <ol className="divide-y divide-rule border-y border-rule">
          {portfolioData.projects.map((project) => (
            <li key={project.id} className="py-8 sm:py-10 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 items-start">
              <button
                onClick={() => onSelectProject(project)}
                className="block overflow-hidden rounded-md border border-rule bg-deep aspect-[16/9] group"
                aria-label={`Read about ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <div>
                <p className="text-sm text-muted">{project.category}</p>
                <h3 className="mt-1 font-display font-bold text-2xl sm:text-[28px] leading-tight text-ink">
                  <button onClick={() => onSelectProject(project)} className="text-left hover:text-accent transition-colors">
                    {project.title}
                  </button>
                </h3>
                <p className="mt-3 text-ink/90">{project.subtitle}</p>
                <p className="mt-3 text-sm text-muted font-mono">{project.tech.join(' · ')}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                  <button onClick={() => onSelectProject(project)} className="link">
                    Read the write-up
                  </button>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">Code</a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">Live</a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
