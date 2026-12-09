import { PROFILE } from "@/data/profile";
import type { BlogAuthor } from "@/types/blog";

export const DEFAULT_AUTHOR_ID = "karim";

export const AUTHORS: Record<string, BlogAuthor> = {
  [DEFAULT_AUTHOR_ID]: {
    id: DEFAULT_AUTHOR_ID,
    name: PROFILE.name,
    monogram: PROFILE.monogram,
    role: PROFILE.shortRole,
    bio: PROFILE.bio,
    avatarUrl: PROFILE.avatarUrl,
    location: PROFILE.location,
    availability: PROFILE.availability,
    url: PROFILE.links.github,
    socials: PROFILE.socials.map(({ key, label, href }) => ({
      key,
      label,
      href,
    })),
  },
};

/**
 * Resolves a blog author by ID, falling back to the default portfolio author.
 */
export function getAuthorById(authorId?: string): BlogAuthor {
  if (authorId && AUTHORS[authorId]) {
    return AUTHORS[authorId];
  }
  return AUTHORS[DEFAULT_AUTHOR_ID];
}
