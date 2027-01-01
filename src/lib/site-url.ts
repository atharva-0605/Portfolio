/**
 * Resolves the canonical site base URL from environment configuration.
 * Avoids hardcoding a production domain before deployment.
 */
export function getConfiguredSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, "");
}

export function getMetadataBase(): URL | undefined {
  const siteUrl = getConfiguredSiteUrl();
  if (!siteUrl) return undefined;
  try {
    return new URL(siteUrl);
  } catch {
    return undefined;
  }
}
