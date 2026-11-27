import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactFooter: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setStatusMessage(`Copied ${PROFILE.email} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setStatusMessage(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formState.subject || `Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opened your default email client with pre-filled details.');
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Pitch & Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono-label text-[var(--accent)]">// 07. LET&apos;S BUILD</div>
              <h2 className="text-section-lg font-bold text-[var(--ink-primary)]">
                Open for Python, Backend &amp; <span className="font-serif-italic font-normal">AI Roles</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                Looking for an engineer who can write clean FastAPI backends, wire agentic LLM tools, debug systems
                issues, and ship production TypeScript UIs? Let&apos;s connect.
              </p>

              {/* Direct Email Copy Box */}
              <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">Direct Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm text-[var(--ink-primary)] hover:text-[var(--accent)] break-all no-underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-hairline)] bg-[var(--bg-void)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { label: 'GitHub', href: PROFILE.github },
                  { label: 'LinkedIn', href: PROFILE.linkedin },
                  { label: 'LeetCode', href: PROFILE.leetcode },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors no-underline"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div aria-live="polite" className="font-mono text-xs text-[var(--accent)] min-h-4">
                {statusMessage}
              </div>
            </div>

            {/* Right Accessible Contact Form */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="lg:col-span-7 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block font-mono text-xs uppercase text-[var(--ink-secondary)]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter / Founder Name"
                    className="w-full px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block font-mono text-xs uppercase text-[var(--ink-secondary)]">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block font-mono text-xs uppercase text-[var(--ink-secondary)]">
                  Role / Topic
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="Python Backend Intern / AI Engineer Role"
                  className="w-full px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-mono text-xs uppercase text-[var(--ink-secondary)]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share team context, role details, or project inquiry..."
                  className="w-full px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 cursor-pointer accent-fill"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Direct mailto link</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-12 sm:py-16 bg-[var(--bg-surface)]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-[clamp(2.4rem,9vw,8.2rem)] font-bold tracking-tighter leading-none font-[var(--font-display)] text-[var(--ink-primary)] select-none">
            DIWAKAR<span className="text-[var(--accent)]">.</span>DEV
          </div>

          <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[var(--ink-muted)]">
            <span>© 2026 Diwakar Chaurasia · B.Tech CSE, KIT Kanpur</span>
            <span>ENGINEERED WITH REACT + TYPESCRIPT + GSAP + LENIS · ZERO AI SLOP</span>
          </div>
        </div>
      </footer>
    </>
  );
};
