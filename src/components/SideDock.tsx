'use client';

import { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function SideDock() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = id === 'hero' ? document.querySelector('section') : document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={id === 'hero' ? '#' : `#${id}`}
          title={label}
          className="group flex items-center gap-2 justify-end"
        >
          <span
            className="font-mono text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {label}
          </span>
          <div
            className={`rounded-full transition-all duration-300 ${
              active === id
                ? 'w-6 h-1.5 bg-accent'
                : 'w-1.5 h-1.5 bg-muted hover:bg-accent/60'
            }`}
          />
        </a>
      ))}
    </div>
  );
}
