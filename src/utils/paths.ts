/**
 * Joins a public asset path cleanly with Astro's configured `base` path.
 * Ensures images & favicons work identically at `/` or `/vuybruh.github.io/`.
 */
export function withBase(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
