'use client';

import { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Contact form submission failed');
      }

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
    }
  };

  const socials = [
    { label: 'GitHub', icon: Github, href: 'https://github.com/adhi1702' },
    { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/adhithyaa-s/' }
  ];

  return (
    <section id="contact" className="py-32 bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle at bottom right, rgba(0,255,135,0.04), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="section-number mb-3">04 / CONTACT</p>
          <h2 className="font-display text-[clamp(48px,8vw,100px)] leading-none">
            <span className="text-text-primary">LET'S</span>
            <br />
            <span className="text-gradient">TALK</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Info */}
          <div className="flex flex-col gap-8">
            <p className="font-sans text-lg text-text-secondary leading-relaxed max-w-md">
              Open to ML engineering roles, research collaborations, and internship opportunities. If you have an interesting problem in AI, I want to hear about it.
            </p>

            {/* Direct email */}
            <a
              href="mailto:adhithyaasabareeswaran2005@gmail.com"
              className="flex items-center gap-3 group w-fit"
            >
              <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                <Mail size={16} className="text-text-secondary group-hover:text-accent transition-colors" />
              </div>
              <div>
                <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-0.5">Email</div>
                <div className="font-sans text-text-primary group-hover:text-accent transition-colors flex items-center gap-1">
                  adhithyaasabareeswaran2005@gmail.com
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </a>

            {/* Socials */}
            <div className="flex flex-col gap-3">
              <div className="font-mono text-xs text-text-muted uppercase tracking-widest">Find me on</div>
              <div className="flex gap-3">
                {socials.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:border-accent hover:text-accent text-text-secondary transition-all duration-200 font-mono text-xs"
                  >
                    <Icon size={14} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Status */}
            <div className="p-5 border border-border rounded-xl bg-bg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs text-accent uppercase tracking-widest">Current Status</span>
              </div>
              <p className="font-sans text-sm text-text-secondary">
                Actively exploring ML engineering roles and research positions. Available for interviews now.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {[
              { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'you@company.com' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="block font-mono text-xs text-text-muted uppercase tracking-widest mb-2">
                  {label}
                </label>
                <input
                  type={type}
                  required
                  placeholder={placeholder}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="w-full bg-bg border border-border rounded px-4 py-3 text-sm font-sans text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="block font-mono text-xs text-text-muted uppercase tracking-widest mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about the project or opportunity..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full bg-bg border border-border rounded px-4 py-3 text-sm font-sans text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-accent text-bg font-mono text-sm font-bold uppercase tracking-widest rounded hover:bg-accent-dim transition-colors disabled:opacity-60"
            >
              {status === 'idle' && (
                <>
                  <Send size={14} />
                  Send Message
                </>
              )}
              {status === 'sending' && (
                <>
                  <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                  Sending...
                </>
              )}
              {status === 'sent' && '✓ Message Sent!'}
              {status === 'error' && 'Try Again'}
            </button>
            <p aria-live="polite" className="font-mono text-xs text-text-muted">
              {status === 'error' && (
                <span className="text-red-400">
                  Could not send your message. Please try again or email me directly.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
