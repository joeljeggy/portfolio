import React, { useEffect, useRef } from 'react';

// Hero background: circuit-board traces routed at 45/90 degrees, with signal
// pulses running along them. Pulses speed up near the pointer. Static when the
// visitor prefers reduced motion.
export default function PcbTraces({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const css = getComputedStyle(canvas);
    const traceColor = css.getPropertyValue('--trace').trim() || '#1f5a48';
    const padColor = css.getPropertyValue('--pad').trim() || '#e6b94f';

    let w = 0, h = 0, dpr = 1, traces = [], pulses = [], raf = 0, last = 0;
    const pointer = { x: -9999, y: -9999 };
    const rand = (a, b) => a + Math.random() * (b - a);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const grid = w < 640 ? 18 : 22;
      const count = Math.round(Math.min(34, Math.max(14, (w * h) / 26000)));
      traces = [];
      for (let i = 0; i < count; i++) {
        // Start on the right edge or bottom edge and route inward.
        let x = Math.random() < 0.7 ? w + 4 : Math.round(rand(w * 0.35, w) / grid) * grid;
        let y = x > w ? Math.round(rand(0, h) / grid) * grid : h + 4;
        const pts = [[x, y]];
        let dir = x > w ? [-1, 0] : [0, -1];
        const segs = Math.floor(rand(3, 6));
        for (let s = 0; s < segs; s++) {
          const len = Math.round(rand(2, 7)) * grid;
          x += dir[0] * len; y += dir[1] * len;
          pts.push([x, y]);
          // turn 45 degrees left or right, staying mostly inward
          const turns = dir[0] !== 0 && dir[1] !== 0
            ? [[dir[0], 0], [0, dir[1]]]
            : dir[0] !== 0 ? [[dir[0], -1], [dir[0], 1]] : [[-1, dir[1]], [1, dir[1]]];
          dir = turns[Math.floor(Math.random() * 2)];
        }
        let length = 0;
        const segLens = [];
        for (let k = 1; k < pts.length; k++) {
          const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
          segLens.push(d); length += d;
        }
        traces.push({ pts, segLens, length, width: Math.random() < 0.25 ? 2.5 : 1.5 });
      }
      pulses = traces.map((t, i) => ({ t: i, pos: Math.random() * t.length, speed: rand(40, 90), next: rand(0, 3) }));
    };

    const pointAt = (tr, d) => {
      let acc = 0;
      for (let k = 0; k < tr.segLens.length; k++) {
        if (acc + tr.segLens[k] >= d) {
          const f = (d - acc) / tr.segLens[k];
          const a = tr.pts[k], b = tr.pts[k + 1];
          return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
        }
        acc += tr.segLens[k];
      }
      return tr.pts[tr.pts.length - 1];
    };

    const drawBase = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const tr of traces) {
        ctx.strokeStyle = traceColor; ctx.lineWidth = tr.width;
        ctx.beginPath();
        tr.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        const [ex, ey] = tr.pts[tr.pts.length - 1];
        ctx.fillStyle = traceColor;
        ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = padColor; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(ex, ey, 2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      drawBase();
      for (const p of pulses) {
        const tr = traces[p.t];
        if (p.next > 0) { p.next -= dt; continue; }
        const [px, py] = pointAt(tr, p.pos);
        const near = Math.hypot(px - pointer.x, py - pointer.y);
        const boost = near < 160 ? 1 + (160 - near) / 60 : 1;
        p.pos += p.speed * boost * dt;
        if (p.pos >= tr.length) { p.pos = 0; p.next = rand(0.5, 4); continue; }
        // a short glowing tail
        ctx.shadowColor = padColor; ctx.shadowBlur = 10;
        for (let k = 0; k < 9; k++) {
          const d = p.pos - k * 5;
          if (d < 0) break;
          const [x, y] = pointAt(tr, d);
          ctx.fillStyle = padColor;
          ctx.globalAlpha = (1 - k / 9) * 0.95;
          ctx.beginPath(); ctx.arc(x, y, tr.width + 1.2 - k * 0.12, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      }
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    };
    const onResize = () => { build(); if (reduce) drawBase(); };

    build();
    if (reduce) drawBase();
    else raf = requestAnimationFrame(frame);

    // Pause when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      if (reduce) return;
      if (entry.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      else if (!entry.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}
