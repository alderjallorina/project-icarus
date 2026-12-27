export type ThemeMode = 'night' | 'day';

export type LifecycleStageId = 'fall' | 'forge' | 'ascension';

export type ProjectSpaceId = LifecycleStageId | 'spark';

/**
 * Straightforward, practical status labels (Section 9).
 */
export type ProjectStatus =
  | 'Concept'
  | 'In Development'
  | 'Discontinued'
  | 'Paused'
  | 'Released';

export type ProjectSchematicKind =
  | 'fall-runner'
  | 'runner'
  | 'orchestrator'
  | 'media'
  | 'concept';

export interface LifecycleStageDefinition {
  id: LifecycleStageId;
  to: string;
  roman: string;
  name: string;
  shortTitle: string;
  environmentName: string;
  statement: string;
  description: string;
  emptyMessage: string;
}

export interface ProjectMilestone {
  phase: string;
  label: string;
  state: 'completed' | 'active' | 'upcoming' | 'archived';
}

export interface ProjectRelation {
  targetSlug: string;
  label: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  fullName?: string;
  workingTitle?: boolean;
  provisionalNote?: string;
  space: ProjectSpaceId;
  category: string;
  status: ProjectStatus;
  featured?: boolean;
  flagship?: boolean;
  period?: string;
  platform?: string;
  summary: string;
  overview: string[];
  /** Core scope, potential capabilities, or areas of interest */
  highlightsLabel?: string;
  highlights?: string[];
  /** Factual reason for discontinuation (for discontinued projects) */
  discontinuedReason?: string;
  /** Verified practical lessons where applicable */
  lessonsLearned?: string[];
  /** Optional considerations or challenges for early concepts */
  considerations?: string[];
  schematic?: ProjectSchematicKind;
  schematicCode?: string;
  milestones?: ProjectMilestone[];
  relations?: ProjectRelation[];
  externalUrl?: string;
  externalLabel?: string;
}

export interface NavItem {
  label: string;
  to: string;
  prototypeReady: boolean;
}

export type JournalCategory =
  | 'Studio'
  | 'Game Development'
  | 'Artificial Intelligence'
  | 'Software & Engineering'
  | 'Project Retrospectives'
  | 'Research & Experiments';

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  order: number;
  /** Included only when a verified publication date exists */
  date?: string;
  featured?: boolean;
  draft?: boolean;
  relatedProjectSlug?: string;
  summary: string;
  body: string;
  headings: ArticleHeading[];
}

export type LabPriority = 'flagship' | 'exploratory';
export type LabStatus = 'Available' | 'Planned';

export interface LabExperiment {
  id: string;
  slug: string;
  title: string;
  category: string;
  priority: LabPriority;
  status: LabStatus;
  targetPhase: string;
  route: string;
  summary: string;
  capabilities: string[];
  technicalNotes: string[];
  accessibilityNotes: string;
  futureEnhancements?: string[];
}
