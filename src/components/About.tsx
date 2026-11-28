import { about } from '@/data/portfolio';
import { MapPin, Calendar, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="section-number mb-3">03 / ABOUT</p>
          <h2 className="font-display text-[clamp(48px,8vw,100px)] leading-none text-text-primary">
            WHO I<br />
            <span className="text-gradient">AM</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left: Bio */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Availability badge */}
            <div className="flex items-center gap-3 w-fit px-4 py-2 border border-accent/30 rounded-full bg-accent/5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs text-accent">Available for opportunities</span>
            </div>

            <p className="font-sans text-xl text-text-primary leading-relaxed">
              {about.intro}
            </p>
            <p className="font-sans text-text-secondary leading-relaxed">
              {about.bio}
            </p>

            {/* Meta info */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-text-muted text-sm font-mono">
                <MapPin size={14} className="text-accent" />
                {about.location}
              </div>
              <div className="flex items-center gap-3 text-text-muted text-sm font-mono">
                <Briefcase size={14} className="text-accent" />
                Open to full-time & contract
              </div>
            </div>

            {/* Large decorative text */}
            <div className="mt-4 font-display text-[80px] leading-none text-surface select-none pointer-events-none">
              ML
            </div>
          </div>

          {/* Right: Experience timeline */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-4 h-px bg-accent" />
              <h3 className="font-mono text-xs text-accent uppercase tracking-widest">
                Experience
              </h3>
            </div>

            <div className="flex flex-col gap-0">
              {about.experience.map((exp, i) => (
                <div key={i} className="relative flex gap-5 pb-10 last:pb-0">
                  {/* Timeline line */}
                  {i < about.experience.length - 1 && (
                    <div className="absolute left-2 top-5 bottom-0 w-px bg-border" />
                  )}

                  {/* Dot */}
                  <div className="relative z-10 mt-1 w-4 h-4 rounded-full border border-accent bg-bg flex-shrink-0 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-sans font-semibold text-text-primary">{exp.role}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">{exp.company}</span>
                      <span className="font-mono text-xs text-text-muted">{exp.period}</span>
                    </div>
                    <p className="font-sans text-sm text-text-secondary mt-1 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Education callout */}
            <div className="mt-8 p-5 border border-border rounded-xl bg-surface">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={12} className="text-accent" />
                <span className="font-mono text-xs text-accent uppercase tracking-widest">Education</span>
              </div>
              <div className="font-sans text-text-primary text-sm font-semibold">
                B.Tech — Computer Science Engineering w/s AI & Machine Learning
              </div>
              <div className="font-mono text-xs text-text-secondary mt-1">
                SRM Institute of Science and Technology, 2022 - 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
