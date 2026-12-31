import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_INTERESTS, PORTFOLIO_PROFILE } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

interface ContactFooterProps {
  onNotify: (message: string) => void;
}

export function ContactFooter({ onNotify }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      onNotify('Please fill in your name, email, subject, and message.');
      return;
    }

    const mailSubject = encodeURIComponent(subject.trim());
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${PORTFOLIO_PROFILE.social.email ?? ''}?subject=${mailSubject}&body=${body}`;

    setSubmitted(true);
    onNotify(
      PORTFOLIO_PROFILE.social.email
        ? 'Opening your email app with the drafted message.'
        : 'Draft opened. Add a recipient in your email app; a public address can be configured in src/data/portfolio.ts.',
    );
  };

  return (
    <>
      <section id="contact" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
        <SectionHeading
          index="09 / CONNECT"
          title="Let's Connect"
          italicAccent="& Collaborate"
          subtitle="I'm always open to meaningful conversations, AI engineering opportunities, speaking engagements, mentorship, and technology collaborations."
        />

        <Reveal delay={0.04} className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Open to
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CONTACT_INTERESTS.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] text-ink-secondary"
              >
                {interest}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="mt-7 flex flex-wrap items-center gap-2.5">
          <a
            href={PORTFOLIO_PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Linkedin className="h-3.5 w-3.5" />
            Connect on LinkedIn
          </a>

          {PORTFOLIO_PROFILE.social.github && (
            <a
              href={PORTFOLIO_PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {PORTFOLIO_PROFILE.social.medium && (
            <a
              href={PORTFOLIO_PROFILE.social.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Medium
            </a>
          )}

          {PORTFOLIO_PROFILE.social.email && (
            <a
              href={`mailto:${PORTFOLIO_PROFILE.social.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-pill px-4 py-2 text-[12px] font-bold text-ink transition-colors hover:border-line-strong"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          )}
          {!PORTFOLIO_PROFILE.social.email && (
            <button
              type="button"
              onClick={() => onNotify('A public email address has not been added yet.')}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-muted transition-colors hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
              Email not provided
            </button>
          )}
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div className="rounded-2xl bg-surface border border-line p-5 sm:p-6">
            {submitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="font-display font-bold text-[15px] text-ink">Message drafted</p>
                <p className="text-[13px] text-ink-secondary mt-1">
                  Your email app opened with the message draft. Connect on LinkedIn anytime or write another note below.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-4 px-4 py-1.5 rounded-full bg-pill border border-line text-[12px] font-medium text-ink hover:border-line-strong cursor-pointer"
                >
                  Write Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full rounded-xl bg-surface-elevated border border-line px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors"
                  />
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Your email"
                    className="w-full rounded-xl bg-surface-elevated border border-line px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors"
                  />
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject"
                    aria-label="Subject"
                    className="w-full rounded-xl bg-surface-elevated border border-line px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors sm:col-span-2"
                  />
                </div>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a quick note about your idea, event, or collaboration..."
                  aria-label="Message"
                  className="w-full rounded-xl bg-surface-elevated border border-line px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-ink text-canvas px-4 py-2 text-[12px] font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Note</span>
                </button>
              </form>
            )}
          </div>
          {!PORTFOLIO_PROFILE.social.email && !submitted && (
            <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
              Submitting opens your email app. Since no public recipient address is configured,
              add the destination address in the draft before sending.
            </p>
          )}
        </Reveal>
      </section>

      <footer className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] font-mono text-ink-muted">
        <p>
          © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1 hover:text-ink transition-colors"
        >
          <span>TOP</span>
          <ArrowUp className="w-3 h-3" />
        </a>
      </footer>
    </>
  );
}
