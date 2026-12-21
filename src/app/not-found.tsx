import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Compass,
  FileText,
  FolderGit2,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: `The requested page could not be found on ${PROFILE.name}'s portfolio.`,
  robots: {
    index: false,
    follow: false,
  },
};

const QUICK_ROUTES = [
  {
    href: "/#projects",
    label: "Projects",
    icon: FolderGit2,
  },
  {
    href: "/blog",
    label: "Blog",
    icon: BookOpen,
  },
  {
    href: "/resume",
    label: "Resume",
    icon: FileText,
  },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-12rem)] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,black,transparent)]"
      />

      <div className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border/80 p-8 text-center sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
        />

        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/35 bg-primary/10 text-primary shadow-sm shadow-primary/15">
          <Compass className="size-7" aria-hidden="true" />
        </div>

        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:text-accent-foreground">
          404 · Page Not Found
        </p>

        <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          This route <span className="text-gradient-cyber">does not exist.</span>
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          The page you are looking for may have been moved, renamed, or removed.
          Return home or jump directly to another section below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold shadow-lg shadow-primary/25",
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/blog"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold",
            )}
          >
            <BookOpen className="size-4" aria-hidden="true" />
            <span>Explore Blog</span>
          </Link>
        </div>

        <div className="mt-8 border-t border-border/60 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Quick destinations
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {QUICK_ROUTES.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-foreground"
                >
                  <Icon className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{route.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
