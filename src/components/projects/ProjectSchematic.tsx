import type { ProjectSchematicKind, ProjectSpaceId } from '@/types/content';
import { cn } from '@/utils/cn';

interface ProjectSchematicProps {
  kind?: ProjectSchematicKind;
  code?: string;
  space?: ProjectSpaceId;
  aspect?: 'wide' | 'card';
  className?: string;
}

export function ProjectSchematic({
  kind = 'concept',
  code = 'CONCEPT DIAGRAM',
  space = 'forge',
  aspect = 'card',
  className,
}: ProjectSchematicProps) {
  const isFall = space === 'fall';

  return (
    <div
      className={cn(
        'relative overflow-hidden border bg-micro-dots',
        aspect === 'wide' ? 'aspect-[16/9] lg:aspect-[16/10]' : 'aspect-[16/10]',
        isFall && 'grayscale',
        className,
      )}
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-inset)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-header)',
          color: 'var(--ink-muted)',
        }}
      >
        <span className="truncate">{code}</span>
        <span className="shrink-0 pl-2" style={{ color: 'var(--ink-faint)' }}>
          DIAGRAM
        </span>
      </div>

      <div className="flex h-full w-full items-center justify-center p-6 pt-11 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {kind === 'runner' && <RunnerBlueprint />}
        {kind === 'fall-runner' && <FallRunnerBlueprint />}
        {kind === 'orchestrator' && <OrchestratorBlueprint />}
        {kind === 'media' && <MediaBlueprint />}
        {kind === 'concept' && <ConceptBlueprint />}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em]"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-header)',
          color: 'var(--ink-faint)',
        }}
      >
        <span>CONCEPTUAL SCHEMATIC (NOT A SCREENSHOT)</span>
        <span>{space.toUpperCase()}</span>
      </div>
    </div>
  );
}

function RunnerBlueprint() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      className="h-full w-full max-h-[170px]"
      aria-hidden="true"
    >
      <path d="M180 28 L34 166" stroke="var(--border-default)" strokeWidth="1" />
      <path d="M180 28 L108 166" stroke="var(--border-strong)" strokeWidth="1" />
      <path
        d="M180 28 L180 166"
        stroke="var(--border-default)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path d="M180 28 L252 166" stroke="var(--border-strong)" strokeWidth="1" />
      <path d="M180 28 L326 166" stroke="var(--border-default)" strokeWidth="1" />

      <line x1="154" y1="54" x2="206" y2="54" stroke="var(--border-default)" strokeWidth="1" />
      <line x1="128" y1="80" x2="232" y2="80" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="94" y1="112" x2="266" y2="112" stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1="56" y1="146" x2="304" y2="146" stroke="var(--ink-secondary)" strokeWidth="1.2" />

      <path d="M128 80 V52 H232 V80" stroke="var(--ink-muted)" strokeWidth="1" />
      <path d="M94 112 V72 H266 V112" stroke="var(--ink-primary)" strokeWidth="1.3" />

      <rect
        x="166"
        y="122"
        width="28"
        height="16"
        stroke="var(--ink-primary)"
        strokeWidth="1.3"
        fill="var(--bg-canvas)"
      />
      <polygon
        points="180,91 188,100 180,109 172,100"
        stroke="var(--accent-solar)"
        strokeWidth="1.4"
        fill="var(--bg-canvas)"
      />
      <circle cx="180" cy="28" r="3.5" fill="var(--accent-solar)" />
    </svg>
  );
}

function FallRunnerBlueprint() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      className="h-full w-full max-h-[170px]"
      aria-hidden="true"
    >
      <path
        d="M180 34 L50 162"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="6 6"
      />
      <path
        d="M180 34 L310 162"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="6 6"
      />
      <path
        d="M180 34 L132 105 M120 124 L98 162"
        stroke="var(--ink-muted)"
        strokeWidth="1.1"
      />
      <path
        d="M180 34 L228 105 M240 124 L262 162"
        stroke="var(--ink-muted)"
        strokeWidth="1.1"
      />
      <rect
        x="126"
        y="78"
        width="108"
        height="48"
        stroke="var(--ink-muted)"
        strokeWidth="1"
        strokeDasharray="4 4"
        fill="var(--bg-canvas)"
      />
      <text
        x="146"
        y="105"
        fill="var(--ink-secondary)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
        letterSpacing="1.3"
      >
        DISCONTINUED
      </text>
    </svg>
  );
}

function OrchestratorBlueprint() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      className="h-full w-full max-h-[170px]"
      aria-hidden="true"
    >
      <path d="M74 90 H144" stroke="var(--ink-muted)" strokeWidth="1" />
      <path d="M216 90 H266 V44 H284" stroke="var(--border-strong)" strokeWidth="1" />
      <path d="M216 90 H284" stroke="var(--ink-primary)" strokeWidth="1.2" />
      <path d="M216 90 H266 V136 H284" stroke="var(--border-strong)" strokeWidth="1" />

      <rect
        x="20"
        y="70"
        width="54"
        height="40"
        stroke="var(--border-strong)"
        strokeWidth="1"
        fill="var(--bg-canvas)"
      />
      <text
        x="33"
        y="93"
        fill="var(--ink-secondary)"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
      >
        TASK
      </text>

      <rect
        x="144"
        y="54"
        width="72"
        height="72"
        stroke="var(--ink-primary)"
        strokeWidth="1.3"
        fill="var(--bg-surface)"
      />
      <circle cx="180" cy="90" r="4" fill="var(--accent-solar)" />

      <rect
        x="284"
        y="28"
        width="56"
        height="32"
        stroke="var(--border-strong)"
        strokeWidth="1"
        fill="var(--bg-canvas)"
      />
      <rect
        x="284"
        y="74"
        width="56"
        height="32"
        stroke="var(--ink-secondary)"
        strokeWidth="1.1"
        fill="var(--bg-canvas)"
      />
      <rect
        x="284"
        y="120"
        width="56"
        height="32"
        stroke="var(--border-strong)"
        strokeWidth="1"
        fill="var(--bg-canvas)"
      />
    </svg>
  );
}

function MediaBlueprint() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      className="h-full w-full max-h-[170px]"
      aria-hidden="true"
    >
      <rect
        x="28"
        y="34"
        width="90"
        height="112"
        stroke="var(--border-strong)"
        strokeWidth="1"
        fill="var(--bg-canvas)"
      />
      <rect
        x="135"
        y="24"
        width="90"
        height="132"
        stroke="var(--ink-primary)"
        strokeWidth="1.2"
        fill="var(--bg-surface)"
      />
      <circle cx="180" cy="64" r="14" stroke="var(--accent-solar)" strokeWidth="1.2" />
      <polygon points="177,58 186,64 177,70" fill="var(--ink-primary)" />
      <line x1="150" y1="98" x2="210" y2="98" stroke="var(--ink-muted)" strokeWidth="1" />
      <line x1="150" y1="112" x2="196" y2="112" stroke="var(--border-default)" strokeWidth="1" />
      <rect
        x="242"
        y="34"
        width="90"
        height="112"
        stroke="var(--border-strong)"
        strokeWidth="1"
        fill="var(--bg-canvas)"
      />
    </svg>
  );
}

function ConceptBlueprint() {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      className="h-full w-full max-h-[170px]"
      aria-hidden="true"
    >
      <circle
        cx="180"
        cy="90"
        r="52"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <rect
        x="138"
        y="48"
        width="84"
        height="84"
        stroke="var(--ink-muted)"
        strokeWidth="1"
      />
      <line x1="92" y1="90" x2="268" y2="90" stroke="var(--border-default)" strokeWidth="1" />
      <line x1="180" y1="24" x2="180" y2="156" stroke="var(--border-default)" strokeWidth="1" />
      <circle cx="180" cy="90" r="4.5" fill="var(--accent-solar)" />
    </svg>
  );
}
