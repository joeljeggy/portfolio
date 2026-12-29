import React from 'react';

export default function ProjectDetailView({ project, onBack }) {
  if (!project) return null;

  return (
    <article className="page pt-8 pb-16 sm:pt-12 sm:pb-24 animate-fadeIn">
      <button onClick={onBack} className="text-[15px] text-muted hover:text-ink transition-colors py-2">
        ← All work
      </button>

      <header className="mt-6 max-w-[62ch]">
        <p className="text-muted">{project.category}</p>
        <h1 className="mt-1 font-display font-extrabold text-[40px] sm:text-[56px] leading-[1.04] tracking-tight text-ink">
          {project.title}
        </h1>
        <p className="mt-4 text-xl leading-snug text-ink/90">{project.subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">Code on GitHub</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">Live demo</a>}
        </div>
      </header>

      <div className="mt-10 overflow-hidden rounded-md border border-rule bg-deep">
        <img src={project.image} alt={`${project.title} screenshot`} className="w-full h-auto" />
      </div>

      <div className="mt-12 space-y-10 max-w-[68ch]">
        <section>
          <h2 className="font-display font-bold text-2xl text-ink">The problem</h2>
          <p className="mt-3 text-ink/90">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display font-bold text-2xl text-ink">What I built</h2>
          <p className="mt-3 text-ink/90">{project.solution}</p>
        </section>
        {project.decisions?.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-2xl text-ink">Decisions worth explaining</h2>
            <ul className="mt-3 space-y-4">
              {project.decisions.map((d) => {
                const i = d.indexOf(':');
                const head = i > 0 ? d.slice(0, i) : null;
                const body = i > 0 ? d.slice(i + 1).trim() : d;
                return (
                  <li key={d} className="pl-4 border-l-2 border-rule text-ink/90">
                    {head && <span className="font-semibold text-ink">{head}. </span>}
                    {body.charAt(0).toUpperCase() + body.slice(1)}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        <section>
          <h2 className="font-display font-bold text-2xl text-ink">Built with</h2>
          <p className="mt-3 font-mono text-[15px] text-muted">{project.tech.join(' · ')}</p>
        </section>
      </div>
    </article>
  );
}
