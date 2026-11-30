'use client';

import { useEffect, useRef, useState } from 'react';
import { skills } from '@/data/portfolio';

export default function Skills() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const techLogos = [
    'PyTorch', 'TensorFlow', 'Python', 'Kubernetes',
    'AWS', 'MySQL','RAG', 'OpenCV',
    'Docker', 'FastAPI', 'Jupyter', 'NextJS', 'Angular', 'SQL'
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="section-number mb-3">02 / SKILLS</p>
          <h2 className="font-display text-[clamp(48px,8vw,100px)] leading-none">
            <span className="text-gradient">TECHNICAL</span>
            <br />
            <span className="text-text-primary">STACK</span>
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {skills.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-px bg-accent" />
                <h3 className="font-mono text-xs text-accent uppercase tracking-widest">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {group.items.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-sans text-sm text-text-primary">{skill.name}</span>
                      <span className="font-mono text-xs text-text-muted">{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: visible ? `${skill.level}%` : '0%',
                          transitionDelay: `${i * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="accent-line mb-12" />

        {/* Tech tags cloud */}
        <div>
          <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-6">
            Tools & Technologies
          </p>
          <div className="flex flex-wrap gap-3">
            {techLogos.map((tech, i) => (
              <div
                key={tech}
                className="px-4 py-2 border border-border rounded text-sm font-mono text-text-secondary bg-bg hover:border-accent hover:text-accent transition-all duration-200 cursor-default"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Stat blocks */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {[
            { value: '97%', label: 'Code coverage\naverage' },
            { value: '<10ms', label: 'Target inference\nlatency' },
            { value: '40+', label: 'Papers read\nper month' },
            { value: '3×', label: 'Model efficiency\nimprovement avg.' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 border border-border rounded-xl bg-bg text-center hover:border-accent transition-colors group">
              <div className="font-display text-4xl text-accent mb-2 group-hover:scale-110 transition-transform origin-center">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-text-muted uppercase tracking-wide whitespace-pre-line leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
