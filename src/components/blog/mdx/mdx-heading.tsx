"use client";

import * as React from "react";
import { Check, Link2 } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

type HeadingLevel = "h2" | "h3" | "h4";

interface MdxHeadingProps extends React.ComponentPropsWithoutRef<"h2"> {
  as: HeadingLevel;
}

/**
 * Article heading with a GitHub-style permalink anchor.
 * The anchor is a real `<a href="#id">`, so it works without JavaScript,
 * is keyboard reachable, and progressively enhances to copy the deep link.
 */
export function MdxHeading({
  as: Tag,
  id,
  children,
  className,
  ...props
}: MdxHeadingProps) {
  const [copied, setCopied] = React.useState(false);

  const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!id) return;
    event.preventDefault();

    window.history.replaceState(null, "", `#${id}`);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${window.location.pathname}#${id}`,
      );
      setCopied(true);
      toast.success("Section link copied");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); the hash
      // navigation above still works, so fail silently.
    }
  };

  return (
    <Tag
      id={id}
      className={cn("group/heading relative scroll-mt-24", className)}
      {...props}
    >
      {children}
      {id ? (
        <a
          href={`#${id}`}
          onClick={handleClick}
          aria-label="Permalink to this section"
          className="ml-2 inline-flex size-6 translate-y-[-0.1em] items-center justify-center rounded-md align-middle text-muted-foreground/70 no-underline opacity-0 transition-all group-hover/heading:opacity-100 hover:bg-muted/70 hover:text-primary focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5 text-accent-success" />
          ) : (
            <Link2 aria-hidden="true" className="size-3.5" />
          )}
        </a>
      ) : null}
    </Tag>
  );
}
