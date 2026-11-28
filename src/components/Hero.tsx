'use client';

import { useEffect, useRef } from 'react';
import { marqueeItems } from '@/data/portfolio';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 135, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connecting lines
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 255, 135, ${0.05 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const allItems = [...marqueeItems, ...marqueeItems];

  return (
    <section className="relative min-h-screen grid-bg flex flex-col justify-center overflow-hidden">
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,255,135,0.04) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="flex flex-col gap-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-accent" />
            <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase">
              ML Engineer & Data Scientist
            </span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2">
            <h1
              className="font-display text-[clamp(80px,14vw,200px)] leading-none tracking-tight text-text-primary"
              style={{ letterSpacing: '-0.02em' }}
            >
              ADHITHYAA
            </h1>
            <h1
              className="font-display text-[clamp(40px,7vw,100px)] leading-none tracking-tight text-gradient"
              style={{ letterSpacing: '-0.02em' }}
            >
              SABAREESWARAN
            </h1>
          </div>

          {/* Subtext row */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-16">
            <p className="font-sans text-text-secondary text-lg max-w-sm leading-relaxed">
              I build AI systems that solve real problems — from medical imaging to multimodal intelligence and health AI.
            </p>

            <div className="flex items-center gap-8">
              {[
                { num: '4+', label: 'AI Projects' },
                { num: '3', label: 'Research domains' },
                { num: '2024', label: 'Active builder' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-display text-4xl text-accent">{stat.num}</span>
                  <span className="font-mono text-xs text-text-muted uppercase tracking-widest mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent text-bg font-mono text-sm font-bold uppercase tracking-widest hover:bg-accent-dim transition-colors rounded"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-border text-text-primary font-mono text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-all rounded"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 border-y border-border bg-surface/50 overflow-hidden py-3 mt-8">
        <div className="flex animate-marquee whitespace-nowrap">
          {allItems.map((item, i) => (
            <span key={i} className="mx-6 font-mono text-xs text-text-muted uppercase tracking-[0.2em] inline-flex items-center gap-6">
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
