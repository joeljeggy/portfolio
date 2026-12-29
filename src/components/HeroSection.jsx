import React from 'react';
import { ArrowRight, Github, Linkedin, Code2, Mail, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { shortcutLabel } from '../utils/platform';

export default function HeroSection({ onOpenTerminal, onNavigate }) {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end lg:justify-center pb-16 pt-28 lg:py-0 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/*
          Two-column grid: left = text content, right = transparent placeholder
          that reserves space for the canvas-rendered solar system visual.
          The WireframeBackground canvas aligns its solar system center to the
          midpoint of the right half of this same max-w-7xl container.
          Collapses to single column below the lg breakpoint.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* LEFT — Text Content */}
          <div className="space-y-5 relative z-10">

            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <span>{portfolioData.personal.status}</span>
            </div>

            {/* Name & Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
                {portfolioData.personal.name}
              </h1>
              <p className="text-base sm:text-xl font-mono text-zinc-400 font-semibold">
                {portfolioData.personal.title}
              </p>
            </div>

            {/* Bio Summary */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
              {portfolioData.personal.bio}
            </p>

            {/* Action Buttons & Social Icons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="gsap-magnetic px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-transform"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Social & Utility Icon Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="gsap-magnetic p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 backdrop-blur-md transition-all"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="gsap-magnetic p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 backdrop-blur-md transition-all"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={portfolioData.personal.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="gsap-magnetic p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 backdrop-blur-md transition-all"
                  title="LeetCode Profile"
                  aria-label="LeetCode Profile"
                >
                  <Code2 className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="gsap-magnetic p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 backdrop-blur-md transition-all"
                  title="Send Email"
                  aria-label="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>

                <button
                  onClick={onOpenTerminal}
                  className="gsap-magnetic hidden md:flex p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 backdrop-blur-md transition-all items-center gap-1.5 text-xs font-mono"
                  title={`Open terminal (${shortcutLabel})`}
                  aria-label="Open terminal"
                >
                  <Terminal className="w-4 h-4" />
                  <span className="text-[11px]">{shortcutLabel}</span>
                </button>
              </div>
            </div>

          </div>

          {/*
            RIGHT — Transparent spacer column.
            This reserves the visual space on desktop so the canvas-rendered
            solar system (WireframeBackground) appears to sit "inside" this area.
            It has no background or border — it's purely a layout placeholder.
            Hidden on mobile (single-column layout) via the grid collapsing.
          */}
          <div className="hidden lg:block" aria-hidden="true" />

        </div>

      </div>
    </section>
  );
}
