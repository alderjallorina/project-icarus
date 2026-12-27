import type { LabExperiment } from '@/types/content';

export const LAB_EXPERIMENTS: LabExperiment[] = [
  // =========================================================================
  // Initial Flagship Priorities (Planned Post-Launch Modules)
  // =========================================================================
  {
    id: 'lab-chess',
    slug: 'chess',
    title: 'Chess Lab',
    category: 'Strategy & Algorithms',
    priority: 'flagship',
    status: 'Planned',
    targetPhase: 'Post-Launch',
    route: '/lab/chess',
    summary:
      'An interactive tactical chess workspace featuring full legal move validation, check and checkmate detection, curated puzzles, and local progress tracking.',
    capabilities: [
      'Complete legal move validation including castling, en passant, and pawn promotion',
      'Check, checkmate, and draw state detection',
      'Curated tactical puzzles with difficulty selection, hints, and verified solutions',
      'Local-only puzzle statistics with reset and retry controls',
    ],
    technicalNotes: [
      'Self-contained client-side rules engine with zero external chess API dependencies',
      'Responsive board geometry adaptable across desktop and mobile screens',
    ],
    accessibilityNotes:
      'Designed for keyboard square-selection and move entry alongside pointer and touch controls, with clear algebraic move announcements.',
    futureEnhancements: [
      'Optional lazy-loaded Web Worker Stockfish opponent (subject to licensing review)',
      'Position editor, opening explorer, and FEN / PGN import and export',
    ],
  },
  {
    id: 'lab-icarus-flight',
    slug: 'icarus-flight',
    title: 'Icarus Flight',
    category: 'Interactive Arcade',
    priority: 'flagship',
    status: 'Planned',
    targetPhase: 'Post-Launch',
    route: '/lab/icarus-flight',
    summary:
      'A lightweight 2D browser arcade ascent experience with responsive controls, escalating obstacle patterns, and local high-score persistence.',
    capabilities: [
      'Simple, responsive keyboard and touch flight controls',
      'Escalating vertical obstacle challenge with pause, restart, and exit states',
      'Local high-score storage without accounts, servers, or leaderboards',
      'Night and Day visual theme compatibility',
    ],
    technicalNotes: [
      'Lightweight HTML5 Canvas / SVG loop suspended automatically when paused or hidden',
    ],
    accessibilityNotes:
      'Clear pre-game control instructions, explicit user-initiated start, and full keyboard pause/exit handling.',
  },
  {
    id: 'lab-algorithm-visualizer',
    slug: 'algorithms',
    title: 'Algorithm Visualizer',
    category: 'Computer Science',
    priority: 'flagship',
    status: 'Planned',
    targetPhase: 'Post-Launch',
    route: '/lab/algorithms',
    summary:
      'An interactive visualization tool demonstrating core computer science sorting algorithms through step-by-step execution and adjustable parameters.',
    capabilities: [
      'Interactive sorting visualizations with comparison and swap highlighting',
      'Adjustable array input size and playback speed controls',
      'Step-by-step single-step execution, pause, and instant reset',
      'Concise explanations of time and space complexity trade-offs',
    ],
    technicalNotes: [
      'Deterministic step-generator architecture enabling clean pause, step, and reset states',
    ],
    accessibilityNotes:
      'Accessible playback controls, high-contrast state indicators not reliant solely on color, and reduced-motion step mode.',
    futureEnhancements: [
      'Grid pathfinding visualizations after the sorting module is verified stable',
    ],
  },

  // =========================================================================
  // Lower-Priority Exploratory Backlog (Reassess Necessity First)
  // =========================================================================
  {
    id: 'lab-physics-sandbox',
    slug: 'physics-sandbox',
    title: 'Physics Sandbox',
    category: 'Simulation',
    priority: 'exploratory',
    status: 'Planned',
    targetPhase: 'Exploratory Backlog',
    route: '/lab/physics-sandbox',
    summary:
      'A lightweight 2D rigid-body and constraint simulation experiment for testing simple collision and gravity behaviors in the browser.',
    capabilities: [
      'Basic 2D body spawning, gravity toggle, and collision inspection',
    ],
    technicalNotes: ['Evaluated for necessity after initial flagship Lab modules ship'],
    accessibilityNotes: 'Keyboard pause/step and clear parameter inputs.',
  },
  {
    id: 'lab-color-studio',
    slug: 'color-studio',
    title: 'Color Studio',
    category: 'Design Systems',
    priority: 'exploratory',
    status: 'Planned',
    targetPhase: 'Exploratory Backlog',
    route: '/lab/color-studio',
    summary:
      'A compact interface utility for testing dark and light theme surface palettes and verifying WCAG contrast ratios.',
    capabilities: [
      'Surface/ink contrast checker and CSS token snippet export',
    ],
    technicalNotes: ['Pure client-side luminance and contrast calculation'],
    accessibilityNotes: 'Numeric contrast readouts paired with explicit pass/fail labels.',
  },
  {
    id: 'lab-particle-playground',
    slug: 'particle-playground',
    title: 'Particle Playground',
    category: 'Graphics & Motion',
    priority: 'exploratory',
    status: 'Planned',
    targetPhase: 'Exploratory Backlog',
    route: '/lab/particle-playground',
    summary:
      'An isolated testbed for tuning lightweight atmospheric motion presets and frame-budget performance.',
    capabilities: [
      'Bounded particle count, velocity, and drift controls',
    ],
    technicalNotes: ['Strict particle caps and automatic reduced-motion suspension'],
    accessibilityNotes: 'Disabled automatically under prefers-reduced-motion unless explicitly stepped.',
  },
];

export function getAvailableLabExperiments(): LabExperiment[] {
  return LAB_EXPERIMENTS.filter((exp) => exp.status === 'Available');
}

export function getFlagshipLabExperiments(): LabExperiment[] {
  return LAB_EXPERIMENTS.filter((exp) => exp.priority === 'flagship');
}

export function getExploratoryLabExperiments(): LabExperiment[] {
  return LAB_EXPERIMENTS.filter((exp) => exp.priority === 'exploratory');
}
