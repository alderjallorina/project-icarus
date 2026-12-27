import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const INQUIRY_AREAS = [
  {
    title: 'General Inquiries',
    description:
      'Questions regarding PROJECT ICARUS, documented studio work, or published articles.',
  },
  {
    title: 'Collaboration Opportunities',
    description:
      'Discussions around software engineering, interactive experiences, game development, or creative partnerships.',
  },
  {
    title: 'Project-Related Communication',
    description:
      'Feedback, playtesting correspondence, or inquiries connected to active projects in The Forge.',
  },
  {
    title: 'Professional Correspondence',
    description:
      'Direct studio-to-studio or business correspondence.',
  },
];

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'General inquiries, collaboration opportunities, and professional correspondence with PROJECT ICARUS.',
  });

  const [copied, setCopied] = useState(false);
  const studioEmail = SITE_CONFIG.contact.email;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(studioEmail);
      } else {
        const input = document.createElement('input');
        input.value = studioEmail;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard errors silently
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Header */}
      <section
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-22">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Correspondence
          </p>
          <h1
            className="mt-3 font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Contact
          </h1>
          <p
            className="mt-5 max-w-[60ch] text-[16.5px] leading-[1.75]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            PROJECT ICARUS welcomes concise, relevant communication regarding
            studio projects, collaborations, and professional inquiries.
          </p>
        </div>
      </section>

      {/* Official Studio Contact Card */}
      <section
        className="border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-inset)',
        }}
      >
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-18">
          <div
            className="border p-7 sm:p-10"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                <Mail className="h-4 w-4" />
                <span>Official Studio Email</span>
              </span>

              <span
                className="border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.13em]"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {SITE_CONFIG.contact.publicIdentity}
              </span>
            </div>

            <div className="mt-6">
              <p
                className="text-[14px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Direct inquiries to {SITE_CONFIG.contact.publicIdentity}:
              </p>

              <a
                href={`mailto:${studioEmail}`}
                className="mt-2 inline-block break-all font-[var(--font-display)] text-2xl font-bold tracking-[-0.02em] underline decoration-1 underline-offset-4 transition-opacity hover:opacity-85 sm:text-3xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {studioEmail}
              </a>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${studioEmail}`}
                  className="inline-flex items-center gap-2.5 border px-6 py-3.5 text-[13.5px] font-semibold transition-opacity hover:opacity-90"
                  style={{
                    borderColor: 'var(--ink-primary)',
                    backgroundColor: 'var(--ink-primary)',
                    color: 'var(--ink-inverse)',
                  }}
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 border px-5 py-3.5 text-[13.5px] font-medium transition-colors cursor-pointer"
                  style={{
                    borderColor: copied
                      ? 'var(--accent-solar)'
                      : 'var(--border-default)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Categories */}
      <section>
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <h2
            className="font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em] sm:text-3xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Scope of Correspondence
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {INQUIRY_AREAS.map((area) => (
              <div
                key={area.title}
                className="border p-6"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <h3
                  className="font-[var(--font-display)] text-lg font-bold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {area.title}
                </h3>
                <p
                  className="mt-2 text-[14.5px] leading-[1.68]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-8"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-[14px]" style={{ color: 'var(--ink-muted)' }}>
              Looking for studio background or current projects?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="border px-4 py-2.5 text-[13.5px] font-medium"
                style={{
                  borderColor: 'var(--border-default)',
                  color: 'var(--ink-primary)',
                }}
              >
                About the Studio
              </Link>
              <Link
                to="/forge"
                className="border px-4 py-2.5 text-[13.5px] font-semibold"
                style={{
                  borderColor: 'var(--ink-primary)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--ink-inverse)',
                }}
              >
                View Active Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
