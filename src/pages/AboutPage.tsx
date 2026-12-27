import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSpaceCounts } from '@/data/projects';
import { SITE_CONFIG } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const AREAS_OF_INTEREST = [
  {
    title: 'Artificial Intelligence',
    description:
      'Intelligent systems, automation, productivity tools, and AI-assisted development workflows.',
  },
  {
    title: 'Software & Engineering',
    description:
      'Web development, software architecture, technical experimentation, and structured problem-solving.',
  },
  {
    title: 'Games & Interactive Experiences',
    description:
      'Game development, interactive systems, gameplay mechanics, progression design, and digital environments.',
  },
  {
    title: 'Business & Digital Ventures',
    description:
      'Entrepreneurship, brand identity, digital commerce concepts, and sustainable independent products.',
  },
  {
    title: 'Creativity & Media',
    description:
      'Interface design, writing, digital content workflows, and creative publishing concepts.',
  },
];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Explore ideas',
    detail:
      'Capture promising concepts across software, games, media, and commerce without premature resource commitments.',
  },
  {
    step: '02',
    title: 'Evaluate feasibility',
    detail:
      'Assess scope, technical constraints, sustainability, and genuine long-term interest before starting production.',
  },
  {
    step: '03',
    title: 'Build prototypes',
    detail:
      'Test core mechanics, workflows, and architectural assumptions through focused local prototypes.',
  },
  {
    step: '04',
    title: 'Test and refine',
    detail:
      'Iterate on promising systems using structured workflows, human review checkpoints, and recoverable backups.',
  },
  {
    step: '05',
    title: 'Continue or discontinue honestly',
    detail:
      'Advance viable builds toward release, and discontinue projects cleanly when priorities or viability change.',
  },
  {
    step: '06',
    title: 'Document useful outcomes',
    detail:
      'Preserve practical takeaways so insights from earlier concepts carry forward into active studio work.',
  },
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About',
    description:
      'What PROJECT ICARUS is, the five areas it explores, how projects are approached, and its independent founder-led structure.',
  });

  const counts = getSpaceCounts();

  const lifecycleSpaces = [
    {
      name: 'The Spark',
      role: 'Ideas and concepts',
      to: '/spark',
      count: `${counts.spark} Concepts`,
      summary:
        'A repository of early ideas and potential ventures under consideration, kept separate from committed development.',
    },
    {
      name: 'The Fall',
      role: 'Discontinued projects',
      to: '/fall',
      count: `${counts.fall} Discontinued`,
      summary:
        'Projects and concepts that were stopped—whether due to lost work, shifting interests, or viability assessments.',
    },
    {
      name: 'The Forge',
      role: 'Active development',
      to: '/forge',
      count: `${counts.forge} In Development`,
      summary:
        'Committed projects currently undergoing active engineering, prototyping, asset production, and testing.',
    },
    {
      name: 'The Ascension',
      role: 'Completed and released projects',
      to: '/ascension',
      count: counts.ascension === 0 ? 'None Released Yet' : `${counts.ascension} Released`,
      summary:
        'Reserved exclusively for finished products and ventures that have been publicly released.',
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* 1. Studio Introduction */}
      <section
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            About the Studio
          </p>

          <h1
            className="mt-4 font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            {SITE_CONFIG.brandName}
          </h1>

          <div
            className="mt-8 max-w-[66ch] space-y-5 text-[16.5px] leading-[1.8]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <p style={{ color: 'var(--ink-primary)' }} className="text-[18px] font-medium leading-[1.7]">
              PROJECT ICARUS is an independent digital studio focused on
              software development, artificial intelligence, interactive
              experiences, and digital ventures.
            </p>
            <p>
              It serves as a central space for documenting projects, exploring
              new ideas, and developing practical solutions across multiple
              disciplines.
            </p>
            <p>
              The studio is driven by curiosity, experimentation, and continuous
              improvement, with an emphasis on building useful and sustainable
              products as an independent, founder-led initiative.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Areas of Interest (Five Practical Areas) */}
      <section
        className="border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-inset)',
        }}
      >
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Focus Areas
          </p>
          <h2
            className="mt-2.5 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Areas of Interest
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS_OF_INTEREST.map((area, idx) => (
              <div
                key={area.title}
                className="border p-6"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span
                  className="font-mono text-[11px] font-medium"
                  style={{ color: 'var(--accent-solar)' }}
                >
                  0{idx + 1}
                </span>
                <h3
                  className="mt-3 font-[var(--font-display)] text-xl font-bold tracking-[-0.02em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {area.title}
                </h3>
                <p
                  className="mt-2.5 text-[14.5px] leading-[1.68]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Studio Approach */}
      <section
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Methodology
          </p>
          <h2
            className="mt-2.5 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            How Projects Are Approached
          </h2>
          <p
            className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.7]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Work is organized around practical evaluation, lean execution, and
            clear decisions about what to continue and what to set aside.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 border p-6"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span
                  className="font-mono text-[12px] font-semibold"
                  style={{ color: 'var(--accent-solar)' }}
                >
                  {item.step}
                </span>
                <div>
                  <h3
                    className="font-[var(--font-display)] text-lg font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1.5 text-[14px] leading-[1.65]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Project Lifecycle & Spaces */}
      <section
        className="border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-inset)',
        }}
      >
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Structure
          </p>
          <h2
            className="mt-2.5 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Project Lifecycle
          </h2>
          <p
            className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.7]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Projects and concepts are separated into four dedicated spaces so
            early ideas are never confused with active builds or finished
            products.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {lifecycleSpaces.map((space) => (
              <Link
                key={space.to}
                to={space.to}
                className="group flex flex-col justify-between border p-6 transition-colors"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--accent-solar)' }}
                    >
                      {space.role}
                    </span>
                    <span
                      className="border px-2.5 py-0.5 text-[11px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {space.count}
                    </span>
                  </div>

                  <h3
                    className="mt-3 font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {space.name}
                  </h3>

                  <p
                    className="mt-2.5 text-[14.5px] leading-[1.68]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {space.summary}
                  </p>
                </div>

                <div
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>Open {space.name}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Founder & Studio Progression */}
      <section>
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Founder */}
            <div
              className="border p-7 sm:p-8 md:col-span-6"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Founder
              </p>
              <h2
                className="mt-2.5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {SITE_CONFIG.founderAlias}
              </h2>
              <p
                className="mt-3 text-[15.5px] font-medium leading-[1.65]"
                style={{ color: 'var(--ink-primary)' }}
              >
                An independent builder exploring technology, artificial
                intelligence, interactive experiences, and digital business.
              </p>
              <p
                className="mt-3.5 text-[14.5px] leading-[1.72]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Informed by studies in computer science, earlier exposure to
                mechatronics, and hands-on interest across web engineering,
                AI-assisted workflows, game design, digital marketing, brand
                building, and strategic problem-solving—including chess.
              </p>
            </div>

            {/* Thematic Studio Progression */}
            <div
              className="border p-7 sm:p-8 md:col-span-6"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Progression
              </p>
              <h2
                className="mt-2.5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                Studio Evolution
              </h2>
              <p
                className="mt-3 text-[14.5px] leading-[1.72]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Early explorations spanned lightweight web publishing concepts,
                creative community ideas, and independent digital service
                ventures—providing practical clarity on scope, viability, and
                where long-term focus belonged.
              </p>
              <p
                className="mt-3.5 text-[14.5px] leading-[1.72]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Today, active work concentrates on structured AI workflow
                orchestration and interactive Roblox game development, while new
                brand, media, and software concepts are evaluated deliberately
                inside The Spark.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
