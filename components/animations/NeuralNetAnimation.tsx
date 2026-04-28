'use client';

import { useEffect, useRef } from 'react';
import s from './NeuralNetAnimation.module.css';

type Node = { x: number; y: number; layer: number; idx: number; a: number };
type Edge = { a: Node; b: Node; w: number; pulse: number };

/** Hero visual for the neural-networks article. Live canvas of a small network mid-thought. */
export default function NeuralNetAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pts: Node[] = [];
    let edges: Edge[] = [];
    let raf = 0;

    const layers = [5, 8, 8, 4];

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cvs.clientWidth;
      H = cvs.clientHeight;
      cvs.width = W * dpr;
      cvs.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const buildNodes = (): Node[] => {
      const arr: Node[] = [];
      layers.forEach((n, li) => {
        const x = ((li + 0.5) / layers.length) * W;
        for (let i = 0; i < n; i++) {
          const y = ((i + 0.5) / n) * H;
          arr.push({ x, y, layer: li, idx: i, a: 0 });
        }
      });
      return arr;
    };

    const buildEdges = () => {
      edges = [];
      pts.forEach((p) => {
        pts.forEach((q) => {
          if (q.layer === p.layer + 1) {
            edges.push({ a: p, b: q, w: Math.random() * 2 - 1, pulse: 0 });
          }
        });
      });
    };

    const init = () => {
      resize();
      pts = buildNodes();
      buildEdges();
    };

    const onResize = () => init();
    window.addEventListener('resize', onResize);
    init();

    const frame = () => {
      ctx.clearRect(0, 0, W, H);

      edges.forEach((e) => {
        e.w += (Math.random() * 2 - 1) * 0.004;
        e.w = Math.max(-1, Math.min(1, e.w));
        e.pulse *= 0.94;
      });

      if (Math.random() < 0.04) {
        pts.filter((p) => p.layer === 0).forEach((p) => { p.a = 1; });
      }
      pts.forEach((p) => { p.a *= 0.92; });

      edges.forEach((e) => {
        if (e.a.a > 0.05) {
          const contrib = e.a.a * Math.abs(e.w) * 0.85;
          e.b.a = Math.min(1, e.b.a + contrib * 0.18);
          e.pulse = Math.max(e.pulse, e.a.a);
        }
      });

      edges.forEach((e) => {
        const intensity = Math.max(0.03, Math.min(0.55, Math.abs(e.w) * 0.4 + e.pulse * 0.6));
        const blue = e.w > 0;
        ctx.strokeStyle = blue
          ? `rgba(122,184,255,${intensity})`
          : `rgba(232,176,74,${intensity})`;
        ctx.lineWidth = 0.5 + Math.abs(e.w);
        ctx.beginPath();
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
        ctx.stroke();
      });

      pts.forEach((p) => {
        const r = 4 + p.a * 6;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        grd.addColorStop(0, `rgba(232,176,74,${0.4 + p.a * 0.6})`);
        grd.addColorStop(1, 'rgba(232,176,74,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(243,238,228,${0.3 + p.a * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(243,238,228,.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className={s.wrap}>
      <canvas ref={canvasRef} />
    </div>
  );
}
