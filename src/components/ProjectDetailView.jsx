import React from 'react';
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Cpu, Layers } from 'lucide-react';

export default function ProjectDetailView({ project, onBack }) {
  if (!project) return null;

  return (
    <div className="pt-24 pb-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12 animate-fadeIn text-left">
      
      {/* Back Button */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900 px-4 py-2.5 rounded-lg border border-zinc-800 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to projects</span>
        </button>
      </div>

      {/* Hero Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
          <Layers className="w-3.5 h-3.5 text-white" />
          <span>{project.category}</span>
        </div>

        {/* Title & In-Line Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs border border-zinc-800 flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-4 h-4 text-white" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        <p className="text-base sm:text-lg text-zinc-300 font-sans max-w-3xl pt-1">
          {project.subtitle}
        </p>
      </div>

      {/* Hero Image */}
      <div className="relative h-52 sm:h-96 rounded-xl overflow-hidden glass-panel border border-zinc-800 bg-zinc-950">
        <img src={project.image} alt={`${project.title} preview`} className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
      </div>

      {/* Problem & Solution Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="glass-panel p-5 sm:p-6 rounded-xl border border-zinc-800 bg-zinc-950/60 space-y-3">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">The problem</h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{project.problem}</p>
        </div>
        <div className="glass-panel p-5 sm:p-6 rounded-xl border border-zinc-800 bg-zinc-950/60 space-y-3">
          <h2 className="text-xs font-mono text-white uppercase tracking-widest">What I built</h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {/* Tech Stack & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="glass-panel p-5 sm:p-6 rounded-xl border border-zinc-800 bg-zinc-950/60 space-y-4">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-white" />
            Tech stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-mono text-zinc-300 bg-zinc-900/80 px-3 py-1.5 rounded-lg border border-zinc-800">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="glass-panel p-5 sm:p-6 rounded-xl border border-zinc-800 bg-zinc-950/60 space-y-4">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Highlights</h2>
          <ul className="space-y-2">
            {project.metrics.map((m) => (
              <li key={m} className="text-sm text-zinc-300 flex items-start gap-2">
                <span className="mt-2 w-1 h-1 rounded-full bg-white flex-shrink-0" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Engineering Rationale */}
      {project.decisions && (
        <div className="space-y-4">
          <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Design decisions</h2>
          <div className="space-y-3">
            {project.decisions.map((dec, idx) => (
              <div key={idx} className="glass-panel p-4 sm:p-5 rounded-xl border border-zinc-800 bg-zinc-950/40 text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                <span>{dec}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
