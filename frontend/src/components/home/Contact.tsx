import { useEffect, useState } from 'react';
import { useContent } from '../../content/ContentProvider';
import { SocialLinks } from '../layout/SocialLinks';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { profile } = useContent();
  const [copied, setCopied] = useState(false);
  const email = profile.data?.publicEmail?.trim() || null;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2_000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    if (!email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      /* clipboard permission denied: the mailto link right above remains available */
    }
  }

  return (
    <Section id="contact" eyebrow="06 / Contact" title="Let’s talk" tinted>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-6 lg:col-span-5">
          <p className="text-lg text-pretty text-muted">
            Have a project, an internship or a role in mind? Send a message, or reach me directly.
          </p>
          {profile.data ? <SocialLinks profile={profile.data} /> : null}
          {email ? (
            <div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-surface/70 px-3.5 text-sm font-medium text-muted transition-colors hover:border-field hover:text-ink"
              >
                <Icon name={copied ? 'check' : 'copy'} size={16} className={copied ? 'text-success' : ''} />
                <span aria-live="polite">{copied ? 'Email copied to clipboard' : 'Copy email address'}</span>
              </button>
            </div>
          ) : null}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
