import type {
  Project,
  ProjectSpaceId,
  ProjectStatus,
} from '@/types/content';

export const PROJECT_STATUSES: ProjectStatus[] = [
  'In Development',
  'Concept',
  'Discontinued',
  'Paused',
  'Released',
];

export const PROJECTS: Project[] = [
  // =========================================================================
  // THE FORGE — Active Development
  // =========================================================================
  {
    id: 'proj-run-it-back',
    slug: 'run-it-back',
    title: 'Run It Back!!!',
    space: 'forge',
    category: 'Game Development / Roblox',
    status: 'In Development',
    featured: true,
    flagship: true,
    platform: 'Roblox',
    schematic: 'runner',
    schematicCode: 'ROBLOX // ENDLESS RUNNER ARCHITECTURE',
    summary:
      'A Roblox endless runner combining escalating difficulty, seasonal environments, obstacles, collectible currency, cosmetics, personal housing, and progression systems.',
    overview: [
      'Run It Back!!! is an active game development project on Roblox that evolved from the earlier discontinued Santa’s Gift Run concept.',
      'Rather than tying gameplay to a single holiday theme, the project centers on third-person endless-runner mechanics across seasonal and biome-based environments with increasing movement speed, obstacle avoidance, and risk-and-reward decisions.',
      'Development work has covered gameplay architecture, technical prototyping, asset production, and iterative testing alongside progression, personal housing customization, and social features.',
    ],
    highlightsLabel: 'Core Design Direction',
    highlights: [
      'Third-person runner gameplay with increasing difficulty and movement speed',
      'Seasonal and biome-based environments with obstacle avoidance',
      'Collectible currency, cosmetics, and milestone-based progression',
      'Risk and reward gameplay decisions',
      'Personal housing, customization, and social interactions',
    ],
    milestones: [
      {
        phase: '01',
        label: 'Gameplay architecture & core movement prototyping',
        state: 'active',
      },
      {
        phase: '02',
        label: 'Environment production, currency & milestone progression',
        state: 'active',
      },
      {
        phase: '03',
        label: 'Personal housing customization & social features',
        state: 'upcoming',
      },
      {
        phase: '04',
        label: 'Iterative playtesting & public release preparation',
        state: 'upcoming',
      },
    ],
    relations: [
      {
        targetSlug: 'santas-gift-run',
        label: 'Evolved directly from the discontinued Santa’s Gift Run concept',
      },
    ],
  },
  {
    id: 'proj-ai-command-center',
    slug: 'ai-command-center',
    title: 'AI Command Center',
    space: 'forge',
    category: 'Artificial Intelligence / Automation',
    status: 'In Development',
    featured: true,
    platform: 'Local Multi-Agent Workflow',
    schematic: 'orchestrator',
    schematicCode: 'WORKFLOW // MULTI-AGENT ORCHESTRATION',
    summary:
      'An experimental orchestration system designed to coordinate AI-assisted development workflows across multiple tools and agents.',
    overview: [
      'AI Command Center explores practical infrastructure for organizing AI-assisted software development across multiple specialized providers and local tools.',
      'A supervised pilot sent a fictional review to Gemini, saved the response and continued the same conversation after a second approval.',
      'The system remains an experimental project in active development rather than a finished public software release.',
    ],
    highlightsLabel: 'Areas Explored',
    highlights: [
      'Structured task delegation and workflow coordination',
      'Prompt management and persistent task state',
      'Human approval checkpoints and controlled execution',
      'Multiple AI provider integration and workflow efficiency',
    ],
    milestones: [
      {
        phase: '01',
        label: 'Local workflow prototypes & structured task state',
        state: 'active',
      },
      {
        phase: '02',
        label: 'Supervised Gemini review and conversation continuation',
        state: 'completed',
      },
      {
        phase: '03',
        label: 'Chat-based approval rehearsal',
        state: 'active',
      },
    ],
  },

  {
    id: 'proj-athena',
    slug: 'athena',
    title: 'Project Athena',
    space: 'forge',
    category: 'AI / Knowledge Management',
    status: 'In Development',
    summary:
      'A personal workspace for keeping project decisions, research and handoffs together.',
    overview: [
      'Athena gives each project a record of what has been decided, what still needs checking and where work should resume.',
      'A new session starts with the relevant project brief and a short list of open questions.',
    ],
    highlights: [
      'Project-specific notes',
      'Decision history',
      'Session handoffs',
    ],
  },
  {
    id: 'proj-argovant',
    slug: 'argovant',
    title: 'ArgoVAnt',
    space: 'forge',
    category: 'Business / Virtual Assistance',
    status: 'Paused',
    summary:
      'A virtual assistant agency built around personal matching and ongoing support.',
    overview: [
      'ArgoVAnt grew out of Unfazed VA Agency. It focuses on matching businesses with assistants who fit their workload and working style.',
      'The website brings client inquiries and assistant applications into separate journeys.',
    ],
    highlights: [
      'Client discovery',
      'Assistant recruitment',
      'Personalized matching',
    ],
    relations: [
      {
        targetSlug: 'unfazed-va-agency',
        label: 'ArgoVAnt grew out of Unfazed VA Agency.',
      },
    ],
  },
  {
    id: 'proj-project-eros',
    slug: 'project-eros',
    title: 'Project Eros',
    space: 'forge',
    category: 'Music / Songwriting',
    status: 'In Development',
    summary:
      'An original songwriting project blending Tagalog melodic rap with atmospheric R&B.',
    overview: [
      'Project Eros explores how Tagalog phrasing shapes melody, rhythm and vocal delivery.',
      'The writing process pairs lyric revisions with timing and recording notes for each vocal part.',
    ],
    highlights: [
      'Tagalog lyric writing',
      'Melodic rap and R&B',
      'Vocal arrangement',
    ],
  },

  // =========================================================================
  // THE FALL — Discontinued Projects
  // =========================================================================
  {
    id: 'proj-santas-gift-run',
    slug: 'santas-gift-run',
    title: "Santa's Gift Run",
    space: 'fall',
    category: 'Game Development',
    status: 'Discontinued',
    featured: true,
    period: 'December 2026',
    platform: 'Roblox',
    schematic: 'fall-runner',
    schematicCode: 'ARCHIVE // SEASONAL RUNNER CONCEPT',
    summary:
      'An early Christmas-themed Roblox runner concept featuring seasonal gameplay, obstacles, rewards, cosmetics, and personal housing.',
    overview: [
      "Santa's Gift Run was developed in December 2026 as a Christmas-themed Roblox runner concept combining obstacle courses, seasonal rewards, cosmetics, and personal player housing.",
      'The original development work was lost following an unsaved Roblox Studio session. Rather than rebuilding the narrow holiday-specific prototype identically, the project was discontinued and replaced by a more structured, broader Roblox runner project: Run It Back!!!.',
    ],
    discontinuedReason:
      'Original work was lost after an unsaved Roblox Studio session, leading to a structured replacement project (Run It Back!!!).',
    highlightsLabel: 'Original Concept Scope',
    highlights: [
      'Christmas-themed endless runner obstacles and seasonal gameplay',
      'Collectible rewards and cosmetic unlocks',
      'Personal player housing concept',
    ],
    lessonsLearned: [
      'Maintain recoverable checkpoints throughout development.',
      'Preserve independent backups outside active editor sessions.',
      'Verify persistence of development work before closing tools.',
      'Establish a structured development workflow prior to scaling asset work.',
    ],
    relations: [
      {
        targetSlug: 'run-it-back',
        label: 'Replaced by the structured Roblox runner project Run It Back!!!',
      },
    ],
  },
  {
    id: 'proj-poets-dump',
    slug: 'poets-dump',
    title: 'Poets Dump',
    space: 'fall',
    category: 'Creative Platform / Web Development',
    status: 'Discontinued',
    platform: 'Web',
    schematic: 'concept',
    schematicCode: 'ARCHIVE // ANONYMOUS PUBLISHING CONCEPT',
    summary:
      'An anonymous poetry-sharing website concept designed around a minimalist black interface and yellow sticky-note-style posts.',
    overview: [
      'Poets Dump explored a lightweight web platform where visitors could publish short poetry entries under chosen aliases without creating conventional user accounts.',
      'The interface direction paired a stark black backdrop with yellow sticky-note-style cards to keep reading and posting immediate and informal.',
      'Development was discontinued prior to launch after interest in pursuing the concept waned and it was no longer considered sufficiently viable at present.',
    ],
    discontinuedReason:
      'Discontinued because interest shifted away from the concept and it was no longer considered sufficiently viable at present.',
    highlightsLabel: 'Concept Details',
    highlights: [
      'Minimalist black interface with yellow sticky-note post layout',
      'Alias-based poetry submissions without conventional user accounts',
    ],
  },
  {
    id: 'proj-lightnovel-commandment',
    slug: 'lightnovel-commandment',
    title: 'LightNovel Commandment',
    space: 'fall',
    category: 'Digital Publishing / Web Development',
    status: 'Discontinued',
    platform: 'Web',
    schematic: 'concept',
    schematicCode: 'ARCHIVE // EDITORIAL BLOG PROJECT',
    summary:
      'A blog project centered on light novels and related written content.',
    overview: [
      'LightNovel Commandment was an editorial web project dedicated to light novels and related written commentary.',
      'Development was discontinued as studio interests and priorities shifted toward interactive experiences and software tooling, and the blog concept was no longer considered sufficiently viable to continue.',
    ],
    discontinuedReason:
      'Discontinued due to changing interests and priorities, as the concept was no longer considered sufficiently viable at present.',
    highlightsLabel: 'Project Focus',
    highlights: [
      'Web publishing structure for light novel coverage and written articles',
    ],
  },
  {
    id: 'proj-unfazed-va-agency',
    slug: 'unfazed-va-agency',
    title: 'Unfazed VA Agency',
    space: 'fall',
    category: 'Entrepreneurship / Digital Services',
    status: 'Discontinued',
    platform: 'Web / Digital Services',
    schematic: 'concept',
    schematicCode: 'ARCHIVE // DIGITAL SERVICES VENTURE',
    summary:
      'An independent virtual assistance and digital services agency venture exploring administrative, customer, and operational support.',
    overview: [
      'Unfazed VA Agency explored an independent digital services model offering administrative support, customer support, social media management, and day-to-day digital operations.',
      'The team built a website for Unfazed before discontinuing the venture. The agency idea later took shape as ArgoVAnt, with a focus on matching clients with virtual assistants.',
    ],
    discontinuedReason:
      'Discontinued due to changing interests, shifting priorities, and doubts regarding current viability.',
    highlightsLabel: 'Services Explored',
    highlights: [
      'Administrative and operational support',
      'Customer support workflows',
      'Social media management',
      'Independent agency web presence',
    ],
    relations: [
      {
        targetSlug: 'argovant',
        label: 'Unfazed VA Agency evolved into ArgoVAnt.',
      },
    ],
  },

  // =========================================================================
  // THE SPARK — Ideas and Concepts (Not committed to active development)
  // =========================================================================
  {
    id: 'idea-unfazed-clothing',
    slug: 'unfazed-clothing',
    title: 'Unfazed Clothing',
    space: 'spark',
    category: 'Fashion / Brand Development',
    status: 'Concept',
    summary:
      'A minimalist clothing brand concept centered on composure, consistency, discipline, and understated design.',
    overview: [
      'Unfazed Clothing is an early brand concept exploring minimalist apparel rooted in restraint, composure, and disciplined visual design.',
      'The proposed brand identity pairs clean luxury-inspired typography with a chess-inspired pawn emblem. No garments have been manufactured or launched; the concept remains under consideration in The Spark.',
    ],
    highlightsLabel: 'Concept Elements',
    highlights: [
      'Brand ethos centered on composure, consistency, and discipline',
      'Proposed chess-inspired pawn emblem',
      'Understated, minimalist luxury styling direction',
    ],
  },
  {
    id: 'idea-cdlc',
    slug: 'cdlc',
    title: 'CDLC',
    fullName: 'Crème de la crème',
    space: 'spark',
    category: 'Fashion Commerce',
    status: 'Concept',
    summary:
      'A curated thrift fashion brand concept with a restrained black, charcoal, and ivory visual identity.',
    overview: [
      'CDLC (Crème de la crème) is a fashion commerce concept focused on selectively curated secondhand and vintage pieces presented through an editorial black, charcoal, and ivory identity.',
      'The concept explores how strong curation and clean presentation elevate thrift commerce without overcomplicating operations. It has not entered commercial operation.',
    ],
    highlightsLabel: 'Concept Elements',
    highlights: [
      'Curated thrift and vintage apparel selection',
      'Black, charcoal, and ivory editorial visual system',
    ],
  },
  {
    id: 'idea-ai-virtual-assistant',
    slug: 'ai-virtual-assistant',
    title: 'AI Virtual Assistant',
    space: 'spark',
    category: 'Artificial Intelligence / Productivity',
    status: 'Concept',
    summary:
      'A proposed AI-powered virtual assistant designed to simplify digital workflows and everyday productivity tasks.',
    overview: [
      'AI Virtual Assistant is a software concept examining how focused AI assistance can reduce friction across routine personal and operational workflows.',
      'The concept remains in the exploratory idea stage; listed capabilities represent potential areas of investigation rather than implemented features.',
    ],
    highlightsLabel: 'Potential Areas of Exploration',
    highlights: [
      'Administrative assistance and routine task organization',
      'Communication drafting and support',
      'Workflow automation across daily tools',
      'Structured personal information management',
    ],
  },
  {
    id: 'idea-midnight-highway',
    slug: 'midnight-highway',
    title: 'Midnight Highway',
    workingTitle: true,
    space: 'spark',
    category: 'Game Development / Roblox',
    status: 'Concept',
    platform: 'Roblox',
    summary:
      'A proposed cinematic nighttime driving experience combining arcade driving, highway environments, music, and solo or multiplayer exploration.',
    overview: [
      'Midnight Highway (working title) is a game concept centered on atmospheric nighttime highway driving on Roblox.',
      'Rather than focusing purely on competitive lap racing, the concept emphasizes mood, open highway environments, music curation, accessible arcade handling, and relaxed solo or multiplayer cruising. Active development has not begun.',
    ],
    highlightsLabel: 'Proposed Concept Pillars',
    highlights: [
      'Cinematic nighttime highway environments',
      'Accessible arcade driving mechanics',
      'Solo cruising and shared multiplayer exploration',
      'Atmospheric audio and music integration considerations',
    ],
    considerations: [
      'Audio implementation requires original or appropriately licensed music.',
    ],
  },
  {
    id: 'idea-digital-media-ventures',
    slug: 'digital-media-ventures',
    title: 'Digital Media Ventures',
    space: 'spark',
    category: 'Digital Media / Entrepreneurship',
    status: 'Concept',
    schematic: 'media',
    schematicCode: 'CONCEPT // DIGITAL PUBLISHING WORKFLOWS',
    summary:
      'An exploration of digital content creation and audience development across online platforms.',
    overview: [
      'Digital Media Ventures explores sustainable formats and repeatable production workflows for independent online media properties.',
      'The concept examines digital content creation and long-term audience development across platforms without claiming active channels or commercial results.',
    ],
    highlightsLabel: 'Areas of Interest',
    highlights: [
      'Faceless content formats',
      'Streamer clipping and short-form video',
      'Original digital media concepts',
      'Sustainable content production workflows',
    ],
  },
  {
    id: 'idea-ai-study-buddy',
    slug: 'ai-study-buddy',
    title: 'AI Study Buddy',
    space: 'spark',
    category: 'Artificial Intelligence / Education',
    status: 'Concept',
    summary:
      'An AI-powered study assistant designed to transform recorded lectures and online classes into structured study materials, simplified notes, and personalized tutoring experiences.',
    overview: [
      'AI Study Buddy is an educational software concept focused on turning recorded lectures and online class sessions into clear, reviewable study materials and guided tutoring support.',
      'The concept remains in the idea stage; development has not begun, and the items below outline potential capabilities under exploration.',
    ],
    highlightsLabel: 'Potential Capabilities',
    highlights: [
      'Lecture audio recording',
      'Online class screen recording, subject to appropriate permissions',
      'Transcription and simplified study notes',
      'Exportable Word study documents',
      'AI-assisted tutoring and review support',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectsBySpace(space: ProjectSpaceId): Project[] {
  return PROJECTS.filter((project) => project.space === space);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(PROJECTS.map((project) => project.category)));
}

export function getSpaceCounts(): Record<ProjectSpaceId, number> {
  return {
    fall: PROJECTS.filter((p) => p.space === 'fall').length,
    forge: PROJECTS.filter((p) => p.space === 'forge').length,
    ascension: PROJECTS.filter((p) => p.space === 'ascension').length,
    spark: PROJECTS.filter((p) => p.space === 'spark').length,
  };
}
