import React from 'react';
import SignalRidges from './effects/SignalRidges';
import { portfolioData } from '../data/portfolioData';

const ticker = ['ESP32 firmware', 'YOLOv11', 'Gemini API', 'Sentence Transformers', 'BM25', 'Flask', 'Home Assistant', 'Cloudflare Tunnels', 'Python', 'C++'];

export default function HeroSection({ onNavigate }) {
  const p = portfolioData.personal;
  return (
    <section id="top" className="border-b border-trace">
      <div className="grid lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:divide-x divide-trace border-b border-trace">
        <div className="relative h-[42vh] min-h-[260px] lg:h-[54vh] border-b lg:border-b-0 border-trace">
          <SignalRidges />
          <p className="hidden sm:block absolute left-4 sm:left-6 bottom-3 text-[13px] text-muted bg-board/90 px-1.5">Move your pointer across the lines</p>
        </div>
        <div className="flex flex-col justify-between p-5 sm:p-6 gap-8">
          <p className="text-xl sm:text-2xl leading-snug tracking-tight">{p.lead}</p>
          <div>
            <p className="text-muted">{p.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('work')} className="bg-silk text-board px-5 py-3 font-semibold hover:bg-pad hover:text-silk transition-colors">See my work</button>
              <a href={`mailto:${p.email}`} className="border border-trace px-5 py-3 font-semibold hover:bg-silk hover:text-board transition-colors">Email me</a>
            </div>
          </div>
        </div>
      </div>
      <h1 className="cond font-extrabold uppercase leading-[0.8] tracking-[-0.01em] text-[21vw] lg:text-[21.6vw] px-3 sm:px-5 pt-4 pb-2 sm:pt-5 whitespace-nowrap overflow-hidden">
        Joel Jeggy
      </h1>
      <div className="border-t border-trace overflow-hidden py-2.5" aria-hidden="true">
        <div className="flex w-max animate-marquee font-mono text-[13px] text-muted">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {ticker.map((t) => (
                <span key={t + k} className="px-5 whitespace-nowrap"><span className="text-pad">/</span> {t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
