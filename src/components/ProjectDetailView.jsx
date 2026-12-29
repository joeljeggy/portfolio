import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ProjectDetailView({ project, onBack, onOpen }) {
  if (!project) return null;
  const others = portfolioData.projects.filter((p) => p.id !== project.id);

  return (
    <article className="page pt-24 sm:pt-28 pb-16 sm:pb-24 animate-fadeIn">
      <button onClick={onBack} className="rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-4 py-2 text-[15px] text-muted hover:text-silk transition-colors">
        Back to all work
      </button>

      <header className="mt-8 max-w-[60ch]">
        <p className="text-pad">{project.category}</p>
        <h1 className="mt-2 font-semibold tracking-[-0.045em] leading-[1] text-[44px] sm:text-[72px] text-silk">
          {project.title}
        </h1>
        <p className="mt-5 text-xl sm:text-2xl leading-snug text-silk/90">{project.subtitle}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3 text-[15px]">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="rounded-xl bg-silk text-board font-medium px-5 py-2.5 hover:bg-white/90 transition-colors">
              Code on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-5 py-2.5 transition-colors">
              Live demo
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-deep">
        <img src={project.image} alt={`${project.title} screenshot`} className="w-full h-auto" />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div className="space-y-10 max-w-[66ch]">
          <section>
            <h2 className="font-semibold tracking-tight text-2xl text-silk">The problem</h2>
            <p className="mt-3 text-silk/85">{project.problem}</p>
          </section>
          <section>
            <h2 className="font-semibold tracking-tight text-2xl text-silk">What I built</h2>
            <p className="mt-3 text-silk/85">{project.solution}</p>
          </section>
          {project.decisions?.length > 0 && (
            <section>
              <h2 className="font-semibold tracking-tight text-2xl text-silk">Decisions worth explaining</h2>
              <ul className="mt-4 space-y-5">
                {project.decisions.map((d) => {
                  const i = d.indexOf(':');
                  const head = i > 0 ? d.slice(0, i) : null;
                  const body = i > 0 ? d.slice(i + 1).trim() : d;
                  return (
                    <li key={d} className="text-silk/85">
                      {head && <h3 className="font-sans font-semibold text-silk">{head}</h3>}
                      <p className="mt-1">{body.charAt(0).toUpperCase() + body.slice(1)}</p>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
        <aside className="lg:pt-1">
          <h2 className="font-sans font-semibold text-pad">Built with</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 text-[14px] text-silk/90">{t}</li>
            ))}
          </ul>
          <h2 className="mt-10 font-sans font-semibold text-pad">More work</h2>
          <ul className="mt-3 space-y-2">
            {others.map((o) => (
              <li key={o.id}>
                <button onClick={() => onOpen(o)} className="link text-left">{o.title}</button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
