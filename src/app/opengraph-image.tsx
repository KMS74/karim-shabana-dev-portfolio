import { PROFILE } from "@/data/profile";
import { createSocialPreviewImage, OG_SIZE } from "@/lib/og-card";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialPreviewImage({
    eyebrow: PROFILE.title,
    headline: PROFILE.name,
    subheadline: PROFILE.bio,
    badgeText: "Remote · Freelance · Relocation (EU & GCC)",
    footerLeft: "Next.js · React · TypeScript · NestJS · Spring Boot · PostgreSQL",
  });
}
