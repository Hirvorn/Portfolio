export interface Step {
  id: string;
  name: string;
  /** Short command-like label shown in the pipeline. */
  cmd: string;
  summary: string;
  detail: string;
  artifact: string;
}

export const steps: Step[] = [
  {
    id: 'interrogate',
    name: 'Interrogate the requirement',
    cmd: 'grill --requirement',
    summary: 'Find the gaps before they become bugs.',
    detail:
      'I let the model challenge the request: edge cases, conflicting rules, missing states, security and offline behaviour. Ambiguity is resolved with product and design, not guessed by the agent.',
    artifact: 'Open questions → answered',
  },
  {
    id: 'spec',
    name: 'Write the spec',
    cmd: 'spec --acceptance-criteria',
    summary: 'Behaviour first, written so a machine can check it.',
    detail:
      'The clarified requirement becomes a short spec with explicit acceptance criteria and a domain vocabulary shared by humans and agents.',
    artifact: 'SPEC.md + acceptance criteria',
  },
  {
    id: 'plan',
    name: 'Plan the change',
    cmd: 'plan --small-steps',
    summary: 'Small, reviewable, reversible steps.',
    detail:
      'The agent explores the codebase and proposes a plan I review and edit: which modules move, which seams change, what is tested where. Nothing runs until the plan makes sense.',
    artifact: 'Approved plan',
  },
  {
    id: 'tdd',
    name: 'Agent-driven TDD',
    cmd: 'tdd --red-green-refactor',
    summary: 'Tests are the contract the agent must honour.',
    detail:
      'Acceptance criteria become failing tests first. The agent implements until they pass, then refactors — inside guardrails defined by project memory, skills and conventions.',
    artifact: 'Green test suite',
  },
  {
    id: 'review',
    name: 'Review & verify',
    cmd: 'review --standards --spec',
    summary: 'Every line is reviewed. By a human, too.',
    detail:
      'Parallel reviews against coding standards and against the spec, static analysis, then I run the feature on a real device. AI accelerates the review; it never replaces it.',
    artifact: 'Reviewed, verified diff',
  },
  {
    id: 'ship',
    name: 'Ship & learn',
    cmd: 'ship --observe',
    summary: 'Production is where value is measured.',
    detail:
      'Staged rollout, vitals and crash monitoring. What we learn flows back into the project memory, so the next feature starts smarter.',
    artifact: 'Feature in production',
  },
];

export const principles = [
  {
    title: 'Humans own the decisions',
    body: 'Agents propose and execute. Architecture, trade-offs and product calls stay with the engineer.',
  },
  {
    title: 'Tests are the contract',
    body: 'If a behaviour is not specified and tested, it does not exist. This is what makes AI output trustworthy.',
  },
  {
    title: 'Context is engineered',
    body: 'Project memory, conventions, glossaries and reusable skills give agents the same context a senior teammate has.',
  },
  {
    title: 'Small, verifiable diffs',
    body: 'Small steps are easy to review, easy to revert and keep the codebase healthy at AI speed.',
  },
];
