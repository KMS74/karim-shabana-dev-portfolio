"use client";

import * as React from "react";
import { ArrowUp, Check, Link2, Share2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

interface PostShareActionsProps {
  title: string;
  url: string;
}

export function PostShareActions({ title, url }: PostShareActionsProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Article link copied to clipboard");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy article link.");
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareOnX = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
  const shareOnLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 px-4 py-3.5 glass-panel sm:px-5">
      <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <Share2 className="size-3.5 text-primary" />
        <span>Share this article</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopyLink}
          className="h-8 gap-1.5 rounded-xl font-mono text-xs"
        >
          {copied ? (
            <Check className="size-3.5 text-accent-success" />
          ) : (
            <Link2 className="size-3.5 text-primary" />
          )}
          <span>{copied ? "Copied" : "Copy link"}</span>
        </Button>

        <a
          href={shareOnX}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-8 items-center rounded-xl border border-border/80 bg-background/50 px-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
        >
          Share on X
        </a>

        <a
          href={shareOnLinkedIn}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-8 items-center rounded-xl border border-border/80 bg-background/50 px-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
        >
          LinkedIn
        </a>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={scrollToTop}
          className="h-8 gap-1 rounded-xl font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowUp className="size-3.5" />
          <span>Top</span>
        </Button>
      </div>
    </div>
  );
}
