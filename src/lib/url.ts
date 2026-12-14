/**
 * Prefix a site-relative path with the configured base (e.g. "/Portfolio/").
 * Page paths get a trailing slash to match GitHub Pages directory URLs and the sitemap
 * (one canonical URL per page); files ("cv.pdf") and anchors ("#work") are left as-is.
 */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  if (!clean) return `${base}/`;
  const isFileOrAnchor = /\.[a-z0-9]+$/i.test(clean) || clean.includes('#');
  return `${base}/${clean}${isFileOrAnchor || clean.endsWith('/') ? '' : '/'}`;
}

/** Absolute URL for canonical / OG / JSON-LD. */
export function absolute(path = ''): string {
  return new URL(href(path), import.meta.env.SITE).toString();
}

export const isTodo = (v: unknown): boolean => typeof v === 'string' && v.trim().startsWith('TODO');
