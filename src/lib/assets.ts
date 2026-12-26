const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Resolves static asset paths safely across Next.js App Router root and optional sub-path deployments.
 */
export function resolveAssetUrl(src: string): string {
  if (/^(https?:|data:|blob:)/.test(src)) return src;
  const clean = src.replace(/^\.?\//, "");
  return `${BASE_PATH}/${clean}`;
}
