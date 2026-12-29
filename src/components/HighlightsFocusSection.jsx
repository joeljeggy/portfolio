import React from 'react';
import { Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function HighlightsFocusSection() {
  return (
    <section className="py-4 sm:py-10 relative text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Current Focus Banner */}
        <div className="glass-panel p-5 sm:p-8 rounded-xl border border-zinc-800 bg-zinc-950/80 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">What I'm building now</h3>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              In progress
            </span>
          </div>

          {/* Single Active Build Display */}
          <div className="bg-zinc-900/60 p-4 sm:p-5 rounded-lg border border-zinc-800 flex items-start gap-3.5">
            <Wrench className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">TempoRun: step counting and automatic stride calibration</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {portfolioData.currentFocus[0]}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
