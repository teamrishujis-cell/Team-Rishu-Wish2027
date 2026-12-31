// Resolves static asset URLs cleanly under both root dev server ('/') and
// GitHub Pages subpath ('/Team-Rishu-Wish2027/').
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
