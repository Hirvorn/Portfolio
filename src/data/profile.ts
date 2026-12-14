/**
 * Single source of truth for personal info.
 * Anything starting with "TODO" is rendered visibly on purpose — fill it in before deploying.
 */

export const CAREER_START = 2013;
export const yearsShipping = new Date().getFullYear() - CAREER_START;

export const profile = {
  name: 'Gionata Barale',
  givenName: 'Gionata',
  familyName: 'Barale',
  jobTitle: 'Senior Android Engineer',
  headline: 'Senior Android Engineer — Kotlin & Compose Multiplatform',
  /** One sentence. Used in hero, meta description and llms.txt. */
  pitch:
    'I turn product ideas into mobile features that reach production — tested, measurable and built to last — with Kotlin Multiplatform, Compose and a disciplined, AI-augmented engineering workflow.',
  /** Short paragraph for the home intro and structured data. */
  summary: `Senior Android Engineer with ${yearsShipping}+ years of shipping software, from banking apps to the connected-car apps of 14 Stellantis brands. Specialised in Kotlin Multiplatform and Compose Multiplatform, focused on delivering real innovation and measurable product value, and known for an AI-augmented way of working that turns requirements into testable features with production-grade quality.`,
  currentCompany: 'Stellantis',
  location: { city: 'Turin', region: 'Piedmont', country: 'Italy', countryCode: 'IT', timeZone: 'Europe/Rome' },
  availability: {
    open: true,
    label: 'Open to new opportunities',
  },
  lookingFor: [
    'Senior / Staff mobile engineering roles — Android, Kotlin Multiplatform, Compose Multiplatform',
    'Teams that care about product impact, quality and modern (AI-augmented) engineering practices',
    'Permanent contract preferred; selected freelance projects considered',
    'Hybrid or on-site preferred, full remote possible — open to relocating abroad',
  ],
  languages: [
    { name: 'Italian', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'French', level: 'Basic' },
  ],
  email: 'barale.gionata@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/gionata-barale',
  },
  /** Path inside /public. Generated from cv/cv.html with `npm run cv`. */
  cvPath: 'cv.pdf',
} as const;

/** Keywords that describe the person — used for schema.org `knowsAbout` and meta keywords. */
export const knowsAbout = [
  'Android development',
  'Kotlin',
  'Kotlin Multiplatform',
  'Compose Multiplatform',
  'Jetpack Compose',
  'Mobile software architecture',
  'Kotlin Coroutines',
  'Automotive connected-car apps',
  'Mobile app security',
  'Test-driven development',
  'AI-assisted software engineering',
  'Agentic coding',
  'Context engineering',
  'Spec-driven development',
];

export const brands = [
  'Maserati',
  'Jeep',
  'Alfa Romeo',
  'Dodge',
  'Ram',
  'Chrysler',
  'FIAT',
  'Abarth',
  'Lancia',
  'Peugeot',
  'Citroën',
  'DS',
  'Opel',
  'Vauxhall',
  'Free2Move',
  'Leasys',
  'Leapmotor',
  'La Stampa',
  'Repower',
  'Banca del Piemonte',
  'CoRipet',
  'Bottero',
];

export const figures = [
  { value: `${yearsShipping}+`, label: 'years shipping software' },
  { value: '14', label: 'automotive brands running my code' },
  { value: '1M+', label: 'daily requests served by backends I built' },
  { value: '8', label: 'countries of industrial plants supported' },
];

export const hobbies = [
  'Guitar',
  'Rock, metal & nordic folk',
  'Mountains over sea',
  'Theatre over cinema',
  'Strategy tabletop & RPGs',
  'Cats and dogs',
  'Apps for friends, for fun',
];
