import type { Metadata } from "next";

import { PROFILE } from "@/data/profile";
import { BlogNotFoundView } from "@/components/blog/blog-not-found-view";

export const metadata: Metadata = {
  title: "404 — Blog Page Not Found",
  description: `The requested blog page or topic could not be found on ${PROFILE.name}'s engineering blog.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogNotFound() {
  return (
    <BlogNotFoundView
      code="404 · Blog Not Found"
      headingPrefix="This blog page"
      headingHighlight="could not be found."
      description="The topic or article you are looking for may have been moved, renamed, or does not exist. Browse the blog index or jump into one of the latest articles below."
    />
  );
}
