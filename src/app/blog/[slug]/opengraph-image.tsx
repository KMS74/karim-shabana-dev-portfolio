import { PROFILE } from "@/data/profile";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { createSocialPreviewImage, OG_SIZE } from "@/lib/og-card";

export const alt = `${PROFILE.name} — Engineering Article`;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return createSocialPreviewImage({
      eyebrow: "Engineering Blog",
      headline: `${PROFILE.name} — Blog`,
      subheadline:
        "Deep dives on Next.js, React, TypeScript, NestJS, and PostgreSQL.",
      badgeText: "Engineering Articles",
      footerLeft: `@${PROFILE.handle} · ${PROFILE.shortRole}`,
    });
  }

  return createSocialPreviewImage({
    eyebrow: `${post.category} · Engineering Blog`,
    headline: post.title,
    subheadline: post.description,
    badgeText: post.readingTime,
    footerLeft: post.tags.slice(0, 4).map((t) => `#${t}`).join("  "),
  });
}
