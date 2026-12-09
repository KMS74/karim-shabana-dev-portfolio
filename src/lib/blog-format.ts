import { slug as githubSlug } from "github-slugger";

const UTC_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/** Deterministic (UTC) date formatting so server and client output always match. */
export function formatPostDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return UTC_DATE_FORMATTER.format(date);
}

/** URL-safe tag slug, e.g. "Next.js" -> "nextjs", "Tailwind CSS" -> "tailwind-css". */
export function tagToSlug(tag: string): string {
  return githubSlug(tag);
}
