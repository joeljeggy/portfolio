import React from 'react';

// Soft drifting colour fields behind the hero, plus a faint dot grid.
// Pure CSS: three blurred blobs on slow transforms. Reduced-motion users get
// a still version through the global reduced-motion rule.
export default function Aurora({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-[20%] left-[-20%] sm:left-[8%] w-[120vw] sm:w-[55vw] max-w-[720px] aspect-square rounded-full bg-[#6d5dfc] opacity-[0.28] blur-[110px] animate-drift1" />
      <div className="absolute top-[5%] right-[-40%] sm:right-[-10%] w-[100vw] sm:w-[45vw] max-w-[620px] aspect-square rounded-full bg-[#16b8a6] opacity-[0.18] blur-[120px] animate-drift2" />
      <div className="absolute top-[35%] left-[20%] sm:left-[35%] w-[80vw] sm:w-[35vw] max-w-[480px] aspect-square rounded-full bg-[#e2558a] opacity-[0.14] blur-[120px] animate-drift3" />
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-board" />
    </div>
  );
}
