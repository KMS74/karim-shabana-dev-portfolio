import type { Metadata } from "next";

import { PROFILE } from "@/data/profile";
import { BlogNotFoundView } from "@/components/blog/blog-not-found-view";

export const metadata: Metadata = {
  title: "404 — Article Not Found",
  description: `The requested article could not be found on ${PROFILE.name}'s engineering blog.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogPostNotFound() {
  return (
    <BlogNotFoundView
      code="404 · Article Not Found"
      headingPrefix="This article"
      headingHighlight="could not be found."
      description="The post may have been moved, renamed, or is still a draft. Explore all published engineering articles on the blog index or read one of the latest posts below."
    />
  );
}
