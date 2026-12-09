import { BlogNotFoundView } from "@/components/blog/blog-not-found-view";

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
