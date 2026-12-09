"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorFallbackProps {
  error: unknown;
  onRetry: () => void;
  code?: string;
  title?: string;
  description?: string;
}

function getErrorDigest(error: unknown): string | null {
  if (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.length > 0
  ) {
    return error.digest;
  }
  return null;
}

function getDevErrorMessage(error: unknown): string | null {
  if (process.env.NODE_ENV !== "development") {
    return null;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (typeof error === "string" && error.length > 0) {
    return error;
  }
  return null;
}

export function ErrorFallback({
  error,
  onRetry,
  code = "500 · Runtime Error",
  title = "Something went wrong.",
  description = "An unexpected error interrupted rendering this view. You can retry the request or return to the home page.",
}: ErrorFallbackProps) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = getErrorDigest(error);
  const devMessage = getDevErrorMessage(error);

  return (
    <section className="relative flex min-h-[calc(100vh-12rem)] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35 mask-[radial-gradient(ellipse_65%_55%_at_50%_40%,black,transparent)]"
      />

      <div className="glass-panel relative w-full max-w-xl overflow-hidden rounded-2xl border border-border/80 p-8 text-center sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-destructive/60 to-transparent"
        />

        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-destructive/35 bg-destructive/10 text-destructive shadow-sm shadow-destructive/10">
          <AlertTriangle className="size-7" aria-hidden="true" />
        </div>

        <p className="inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-destructive">
          {code}
        </p>

        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          {description}
        </p>

        {(digest || devMessage) && (
          <div className="mx-auto mt-5 max-w-md rounded-xl border border-border/70 bg-muted/40 px-4 py-2.5 text-left font-mono text-xs text-muted-foreground">
            {digest && (
              <p className="truncate">
                <span className="text-foreground/80">Digest:</span> {digest}
              </p>
            )}
            {devMessage && (
              <p className="mt-1 line-clamp-3 wrap-break-word text-destructive/90">
                {devMessage}
              </p>
            )}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onRetry()}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold shadow-lg shadow-primary/25",
            )}
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold",
            )}
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
