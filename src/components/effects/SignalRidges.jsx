import React, { useEffect, useRef } from 'react';

// Stacked signal lines, drawn back to front so each one hides the lines behind
// it. Each line is a sum of slow sine waves; a bump follows the pointer, so the
// field reacts like a sensor reading. One line is drawn in the accent colour.
// A single still frame is drawn when the visitor prefers reduced motion.
export default function SignalRidges({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const ink = '#0e0e0e', paper = '#ecebe6', accent = '#ff4d00';
    let w = 0, h = 0, raf = 0, t = 0, last = 0;
    const ptr = { x: 0.62, y: 0.5, tx: 0.62, ty: 0.5, on: 0, ton: 0.35 };
    const seeds = Array.from({ length: 64 }, (_, i) => ({
      a: 0.6 + ((i * 37) % 11) / 11, b: 1.3 + ((i * 53) % 7) / 7, p: (i * 1.7) % 6.28,
    }));

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.fillStyle = paper; ctx.fillRect(0, 0, w, h);
      const rows = Math.max(18, Math.min(40, Math.round(h / 14)));
      const gap = h / (rows + 4);
      const step = Math.max(3, Math.round(w / 260));
      const accentRow = Math.round(rows * 0.58);
      for (let r = 0; r < rows; r++) {
        const s = seeds[r % seeds.length];
        const base = gap * (r + 3);
        const rowDist = Math.abs(base / h - ptr.y);
        const rowGain = Math.exp(-(rowDist * rowDist) / 0.03);
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const u = x / w;
          const centre = Math.exp(-((u - 0.5) ** 2) / 0.09);
          const wave = Math.sin(u * 9 * s.a + t * 0.9 + s.p) * 0.5 + Math.sin(u * 23 * s.b - t * 1.4 + s.p * 2) * 0.25 + Math.sin(u * 51 + t * 2.1 + r) * 0.08;
          const bump = Math.exp(-((u - ptr.x) ** 2) / 0.006) * rowGain * ptr.on;
          const amp = gap * (0.35 + centre * 1.6) + gap * 5 * bump;
          const y = base - Math.abs(wave) * amp * (0.4 + centre) - bump * gap * 2.5;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
        ctx.fillStyle = paper; ctx.fill();
        ctx.strokeStyle = r === accentRow ? accent : ink;
        ctx.lineWidth = r === accentRow ? 2 : 1;
        ctx.stroke();
      }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      t += dt;
      ptr.x += (ptr.tx - ptr.x) * 0.08; ptr.y += (ptr.ty - ptr.y) * 0.08; ptr.on += (ptr.ton - ptr.on) * 0.05;
      if (ptr.ton < 0.5) { ptr.tx = 0.5 + Math.sin(t * 0.35) * 0.3; ptr.ty = 0.55 + Math.sin(t * 0.23) * 0.15; }
      draw();
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      ptr.tx = x; ptr.ty = y; ptr.ton = 1;
    };
    const onLeave = () => { ptr.ton = 0.35; };

    size();
    if (reduce) draw(); else raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([en]) => {
      if (reduce) return;
      if (en.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      else if (!en.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(canvas);
    const onResize = () => { size(); draw(); };
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block w-full h-full touch-pan-y ${className}`} />;
}
