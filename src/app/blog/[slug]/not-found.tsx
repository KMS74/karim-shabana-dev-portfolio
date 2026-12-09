import Link from "next/link";
import { ArrowLeft, FileSearch } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function BlogPostNotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/35 bg-primary/10 text-primary">
        <FileSearch className="size-7" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        404 · Article Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        This article could not be found.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        The post may have been moved, renamed, or is still a draft. Explore all
        published engineering articles on the blog index.
      </p>
      <Link
        href="/blog"
        className={cn(
          buttonVariants({ variant: "default", size: "sm" }),
          "mt-7 gap-2 rounded-xl font-semibold",
        )}
      >
        <ArrowLeft className="size-4" />
        <span>Back to Blog</span>
      </Link>
    </div>
  );
}
