'use client';

import { useState } from 'react';
import { projects } from '@/data/portfolio';
import { ArrowUpRight, Github } from 'lucide-react';
import FadeIn from './FadeIn';

export default function Projects() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-20">
          <div>
            <p className="section-number mb-3">01 / PROJECTS</p>
            <h2 className="font-display text-[clamp(48px,8vw,100px)] leading-none text-text-primary">
              SELECTED
              <br />
              <span className="text-gradient">WORK</span>
            </h2>
          </div>
          <p className="hidden md:block text-text-secondary max-w-xs text-sm leading-relaxed font-sans">
            Production systems and research projects spanning forecasting, language models, and real-time ML.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={i * 120}>
            <article
              className="card-hover rounded-xl p-8 bg-surface cursor-pointer group relative overflow-hidden h-full"
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Accent corner */}
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-10 transition-opacity duration-300 group-hover:opacity-20"
                style={{
                  background: `radial-gradient(circle at top right, ${project.accent}, transparent)`,
                }}
              />

              {/* Project number + year */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-text-muted">{project.id}</span>
                <span className="font-mono text-xs text-text-muted">{project.year}</span>
              </div>

              {/* Title */}
              <h3 className="font-sans text-2xl font-bold text-text-primary mb-1 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="font-mono text-xs mb-4" style={{ color: project.accent }}>
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6 font-sans">
                {project.description}
              </p>

              {/* Metrics */}
              <div className="flex gap-6 mb-6 border-t border-border pt-4">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-lg font-bold" style={{ color: project.accent }}>
                      {m.value}
                    </div>
                    <div className="font-mono text-xs text-text-muted uppercase tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-auto">
                <a
                  href={project.link}
                  className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
                >
                  <ArrowUpRight size={14} />
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent transition-colors"
                >
                  <Github size={14} />
                  Source
                </a>
              </div>
            </article>
            </FadeIn>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="mt-16 flex items-center gap-6">
          <div className="flex-1 accent-line" />
          <a
            href="https://github.com/adhi1702"
            className="font-mono text-xs text-text-muted hover:text-accent transition-colors uppercase tracking-widest flex items-center gap-2"
          >
            <Github size={12} />
            More on GitHub
          </a>
          <div className="flex-1 accent-line" />
        </div>
      </div>
    </section>
  );
}
