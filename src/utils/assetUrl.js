/**
 * Resolves a static portal asset path relative to Vite's BASE_URL (`/`).
 * Works uniformly from root `/`, hash routes `#/...`, and prerendered subpaths `/domains/.../`.
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(?:https?:|data:|blob:|\/)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\.?\//, '')}`;
}
