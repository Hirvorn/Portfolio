import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profile, knowsAbout, brands } from '../data/profile';
import { pillars } from '../data/expertise';
import { experience } from '../data/experience';
import { absolute, isTodo } from '../lib/url';

/** Concise, factual, LLM-readable profile (https://llmstxt.org). */
export const GET: APIRoute = async () => {
  const work = (await getCollection('work', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
  const clean = (s: string) => !s.includes('TODO');

  const body = `# ${profile.name}

> ${profile.headline}. ${profile.pitch}

${profile.summary}

- Location: ${profile.location.city}, ${profile.location.country} (open to relocation, hybrid/on-site preferred, remote possible)
- Availability: ${profile.availability.label}
- Languages: ${profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}
- Contact: ${profile.email} · LinkedIn ${profile.links.linkedin}

## Core expertise

${pillars
  .map((p) => `### ${p.title}\n${p.claim}\n${p.proof.filter(clean).map((x) => `- ${x}`).join('\n')}\nSkills: ${p.tags.join(', ')}`)
  .join('\n\n')}

## Experience

${experience
  .filter((r) => !isTodo(r.company))
  .map((r) => `- ${r.role}, ${r.company} (${r.period.replace(/ — TODO.*/, '')}): ${r.highlights.join(' ')}`)
  .join('\n')}

## Brands and clients whose products include my code

${brands.join(', ')}

## Topics

${knowsAbout.join(', ')}

## Pages

- [Home](${absolute()}): profile, expertise, selected work, experience, contact
- [How I build software with AI](${absolute('ai')}): the AI-augmented, test-first engineering method
${work.map((w) => `- [${w.data.title}](${absolute(`work/${w.id}`)}): ${w.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
