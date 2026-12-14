export interface Pillar {
  id: string;
  index: string;
  title: string;
  /** Keyword-rich subtitle, reads like the job title a recruiter searches for. */
  kicker: string;
  claim: string;
  proof: string[];
  tags: string[];
  link?: { href: string; label: string };
}

export const pillars: Pillar[] = [
  {
    id: 'android',
    index: '01',
    title: 'Mobile software engineering',
    kicker: 'Senior Android Engineer · Kotlin · Jetpack Compose',
    claim:
      'Production Android apps where failure is not an option: cars that unlock remotely, banks that authenticate with biometrics.',
    proof: [
      'Built security-critical Remote Commands for the connected-car apps of 14 Stellantis brands',
      'Introduced Jetpack Compose and led the first full migration of a Stellantis app from Views, now helping other teams',
      'Designed the main Bluetooth communication service between app and vehicle',
      'Owned the European Google Play Console: releases, health and vitals for the group’s apps',
    ],
    tags: [
      'Kotlin',
      'Jetpack Compose',
      'Coroutines & Flow',
      'MVI / MVVM',
      'Modularisation',
      'Security & biometrics',
      'Bluetooth LE',
      'Performance',
      'Unit / UI testing',
      'CI/CD',
      'Play Console',
    ],
    link: { href: 'work/stellantis-remote-commands', label: 'Read the Remote Commands case study' },
  },
  {
    id: 'kmp',
    index: '02',
    title: 'Kotlin & Compose Multiplatform',
    kicker: 'KMP expert · Compose Multiplatform expert',
    claim:
      'One Kotlin codebase, native results: shared business logic and shared UI across Android and iOS without giving up quality.',
    proof: [
      'Architect shared modules with clean boundaries: domain, data and presentation in common code',
      'Ship shared UI with Compose Multiplatform while keeping platform-native integrations where they matter',
      'Plan incremental migrations from Android-only codebases to KMP — no big-bang rewrites',
      'Took a production connected-car app from 0% to 30% shared code across Android and iOS, heading towards 70%',
    ],
    tags: [
      'Kotlin Multiplatform',
      'Compose Multiplatform',
      'expect / actual',
      'Ktor',
      'SQLDelight',
      'Koin',
      'Swift interop',
      'Gradle convention plugins',
      'Shared ViewModels',
    ],
    link: { href: 'work/kotlin-multiplatform', label: 'How I approach KMP' },
  },
  {
    id: 'ai',
    index: '03',
    title: 'AI-augmented engineering',
    kicker: 'Agentic coding · Spec-driven development · AI-assisted TDD',
    claim:
      'I use AI the structured way: requirements get interrogated, specs become tests, agents implement, humans decide. Faster, and better.',
    proof: [
      'Requirements stress-tested with LLMs before a line of code is written',
      'Specs with acceptance criteria that become the tests agents must turn green',
      'Context engineering: project memory, reusable skills and sub-agents tuned to the codebase',
      'Every AI-written change goes through review, verification and quality gates before production',
    ],
    tags: [
      'Claude Code',
      'Agentic workflows',
      'Context engineering',
      'CLAUDE.md / skills',
      'Sub-agents',
      'Spec-driven dev',
      'AI-assisted TDD',
      'AI code review',
      'Prompt design',
    ],
    link: { href: 'ai', label: 'See the full method' },
  },
];
