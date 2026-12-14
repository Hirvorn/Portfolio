import { profile, knowsAbout } from '../data/profile';
import { absolute, isTodo } from './url';

/** Build time, used as dateModified for articles. */
export const BUILD_DATE = new Date().toISOString();

export const personId = () => `${absolute()}#person`;

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': personId(),
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.jobTitle,
    description: profile.summary,
    url: absolute(),
    image: absolute('og/index.png'),
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressRegion: profile.location.region,
      addressCountry: profile.location.countryCode,
    },
    ...(isTodo(profile.currentCompany)
      ? {}
      : { worksFor: { '@type': 'Organization', name: profile.currentCompany } }),
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'University of Turin' }],
    knowsAbout,
    knowsLanguage: profile.languages.map((l) => l.name),
    sameAs: [profile.links.linkedin],
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${absolute()}#website`,
    url: absolute(),
    name: `${profile.name} — ${profile.jobTitle}`,
    inLanguage: 'en',
    publisher: { '@id': personId() },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export function articleSchema(opts: { title: string; description: string; path: string; keywords?: string[] }) {
  return {
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: absolute(opts.path),
    mainEntityOfPage: absolute(opts.path),
    image: absolute(`og/${opts.path || 'index'}.png`),
    dateModified: BUILD_DATE,
    inLanguage: 'en',
    author: { '@id': personId() },
    publisher: { '@id': personId() },
    ...(opts.keywords ? { keywords: opts.keywords.join(', ') } : {}),
  };
}
