import type { LifecycleStageDefinition, NavItem } from '@/types/content';

export const SITE_CONFIG = {
  brandName: 'PROJECT ICARUS',
  founderAlias: 'Icarus',
  classification: 'Independent Digital Studio & Experimental Lab',
  heroHeadline: "MY WINGS DON'T BURN ANYMORE.",
  heroSupportingDescription:
    'Exploring technology, intelligent systems, interactive experiences, and digital ventures.',
  motto: 'Build. Experiment. Evolve.',
  journeyHeadline: 'FAIL. REBUILD. ASCEND.',
  sparkGatewayCopy: 'Explore ideas and concepts under consideration.',
  contact: {
    publicIdentity: 'PROJECT ICARUS',
    email: 'projecticarus.studio@gmail.com',
  },
  metadata: {
    siteOrigin: 'https://alderjallorina.github.io',
    publicBaseUrl: 'https://alderjallorina.github.io/project-icarus/',
    defaultTitle: 'PROJECT ICARUS — Independent Digital Studio & Experimental Lab',
    defaultDescription:
      'PROJECT ICARUS is an independent digital studio and experimental lab exploring technology, intelligent systems, interactive experiences, and digital ventures.',
  },
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'The Spark', to: '/spark', prototypeReady: true },
  { label: 'Lab', to: '/lab', prototypeReady: true },
  { label: 'Journal', to: '/journal', prototypeReady: true },
  { label: 'About', to: '/about', prototypeReady: true },
  { label: 'Contact', to: '/contact', prototypeReady: true },
];

export const LIFECYCLE_STAGES: LifecycleStageDefinition[] = [
  {
    id: 'fall',
    to: '/fall',
    roman: 'Chapter I',
    name: 'THE FALL',
    shortTitle: 'The Fall',
    environmentName: 'The Abyss',
    statement: 'Every failure leaves a lesson.',
    description:
      'Discontinued projects, retired concepts, and practical takeaways documented openly.',
    emptyMessage: 'No discontinued projects are currently recorded.',
  },
  {
    id: 'forge',
    to: '/forge',
    roman: 'Chapter II',
    name: 'THE FORGE',
    shortTitle: 'The Forge',
    environmentName: 'The Workshop',
    statement: 'Ambition refined through discipline.',
    description:
      'Projects committed to active engineering, technical prototyping, and iterative testing.',
    emptyMessage: 'No projects are currently in active development.',
  },
  {
    id: 'ascension',
    to: '/ascension',
    roman: 'Chapter III',
    name: 'THE ASCENSION',
    shortTitle: 'The Ascension',
    environmentName: 'Beyond the Summit',
    statement: "My wings don't burn anymore.",
    description:
      'Completed and publicly released products that have finished active development milestones.',
    emptyMessage: 'No released projects yet.',
  },
];

export const SPACE_META = {
  fall: {
    to: '/fall',
    shortTitle: 'The Fall',
    label: 'The Fall — Discontinued Projects',
  },
  forge: {
    to: '/forge',
    shortTitle: 'The Forge',
    label: 'The Forge — Active Development',
  },
  ascension: {
    to: '/ascension',
    shortTitle: 'The Ascension',
    label: 'The Ascension — Released Projects',
  },
  spark: {
    to: '/spark',
    shortTitle: 'The Spark',
    label: 'The Spark — Ideas & Concepts',
  },
} as const;

export function getLifecycleStage(id: string) {
  return LIFECYCLE_STAGES.find((stage) => stage.id === id);
}
