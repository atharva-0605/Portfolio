import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes safely, resolving conflicts via tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Returns true when a URL is an external http(s) link.
 */
export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

/**
 * Returns safe target/rel attributes for external links.
 */
export function externalLinkProps(url: string) {
  if (!isExternalUrl(url)) {
    return {};
  }
  return {
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };
}
