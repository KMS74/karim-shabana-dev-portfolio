import { PROFILE } from "@/data/profile";
import { createSocialPreviewImage, OG_SIZE } from "@/lib/og-card";

export const alt = `${PROFILE.name} — Engineering Blog`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function BlogOpenGraphImage() {
  return createSocialPreviewImage({
    eyebrow: "Engineering Blog & Technical Writing",
    headline: `${PROFILE.name} — Blog`,
    subheadline:
      "Deep dives on Next.js, React, TypeScript, NestJS, PostgreSQL, and production architecture.",
    badgeText: "MDX · Tutorials · Case Studies",
    footerLeft: `${PROFILE.handle} · Frontend & Full-Stack Engineering`,
  });
}
