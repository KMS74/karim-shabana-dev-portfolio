"use client";

import * as React from "react";
import Image from "next/image";
import { ExternalLink, Maximize2 } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Responsive MDX image & architecture-diagram figure with full-viewport
 * lightbox modal and accessible caption.
 */
export function Figure({
  src,
  alt,
  caption,
  width = 1200,
  height = 675,
  className,
}: FigureProps) {
  const [open, setOpen] = React.useState(false);
  const isSvg = src.toLowerCase().endsWith(".svg");

  return (
    <>
      <figure
        className={cn(
          "not-prose my-8 overflow-hidden rounded-2xl border border-border/80 glass-panel",
          className,
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Inspect full-size image: ${alt}`}
          className="group/fig relative block w-full cursor-zoom-in overflow-hidden bg-[#0b0d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized={isSvg}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 820px"
            className="h-auto w-full object-contain transition-transform duration-300 group-hover/fig:scale-[1.01]"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-medium text-white/95 opacity-85 backdrop-blur-md transition-opacity sm:opacity-0 sm:group-hover/fig:opacity-100">
            <Maximize2 className="size-3" />
            <span>Click to expand</span>
          </span>
        </button>

        {caption ? (
          <figcaption className="border-t border-border/60 px-4 py-3 text-center text-xs leading-relaxed text-muted-foreground sm:px-6 sm:text-[13px]">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex max-h-[92vh] w-[95vw] max-w-[95vw] flex-col gap-3 border-border/80 bg-background/95 p-4 backdrop-blur-xl sm:max-w-[92vw] sm:p-5 xl:max-w-345">
          <div className="flex flex-wrap items-start justify-between gap-3 pr-9">
            <DialogHeader className="min-w-0 text-left">
              <DialogTitle className="font-heading text-base font-bold text-foreground sm:text-lg">
                {alt}
              </DialogTitle>
              {caption ? (
                <DialogDescription className="text-xs leading-relaxed sm:text-sm">
                  {caption}
                </DialogDescription>
              ) : null}
            </DialogHeader>

            <a
              href={src}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Open original image in new tab"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/60 text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
            >
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-border/70 bg-[#0b0d1a]">
            <div className="flex min-h-full items-center justify-center p-2 sm:p-4">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                unoptimized={isSvg}
                sizes="95vw"
                className="h-auto max-h-[78vh] w-full select-none object-contain"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
