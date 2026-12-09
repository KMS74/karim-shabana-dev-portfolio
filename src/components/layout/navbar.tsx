"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { BookOpen, FileText, Menu, Moon, Search, Sun } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { useCommandPalette } from "@/components/providers/app-providers";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work-with-me", label: "Hire" },
  { id: "contact", label: "Contact" },
];

function BlogNewBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-cyber-cyan/45 bg-cyber-cyan/12 px-1.5 py-0.5 font-mono text-[9px] leading-none font-bold uppercase tracking-wider text-cyber-cyan dark:bg-cyber-cyan/15">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-cyber-cyan motion-safe:animate-pulse"
      />
      New
    </span>
  );
}

function DesktopRouteLink({
  href,
  label,
  icon,
  badge,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium whitespace-nowrap transition-all xl:px-2.5 xl:text-sm",
        isActive
          ? "bg-primary/14 text-primary shadow-xs dark:text-accent-foreground"
          : "text-muted-foreground hover:bg-muted/65 hover:text-foreground",
      )}
    >
      {icon}
      <span>{label}</span>
      {badge}
    </Link>
  );
}

function MobileRouteLink({
  href,
  label,
  icon,
  badge,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: React.ReactNode;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "inline-flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary/12 text-primary dark:text-accent-foreground"
          : "text-primary hover:bg-primary/10",
      )}
    >
      <span className="inline-flex items-center gap-2">
        {icon}
        <span>{label}</span>
      </span>
      {badge}
    </Link>
  );
}

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const { setOpen } = useCommandPalette();
  const [activeId, setActiveId] = React.useState<string>("");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header
      data-site-header="true"
      className="sticky top-3 z-40 w-full px-3 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl border border-border/80 px-3.5 glass-surface sm:h-15 sm:px-5">
        <Link
          href="/#top"
          className="group flex items-center gap-2.5 font-heading text-sm font-bold tracking-tight text-foreground"
        >
          <Image
            src="/logo.png"
            alt={`${PROFILE.name} logo`}
            width={34}
            height={34}
            priority
            className="size-8.5 shrink-0 rounded-xl border border-primary/35 object-cover shadow-sm shadow-primary/25 transition-transform group-hover:scale-105"
          />
          <span className="flex shrink-0 flex-col leading-none whitespace-nowrap">
            <span className="text-sm font-bold tracking-tight text-foreground sm:text-[15px]">
              Karim <span className="text-gradient-cyber">Shabana</span>
            </span>
            <span className="hidden font-mono text-[10px] font-medium text-muted-foreground xl:inline-block">
              Frontend &amp; Full-Stack
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden shrink-0 items-center gap-0.5 rounded-xl border border-border/70 bg-background/60 p-1 backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={cn(
                  "rounded-lg px-2 py-1 text-[13px] font-medium whitespace-nowrap transition-all xl:px-2.5 xl:text-sm",
                  isActive
                    ? "bg-primary/14 text-primary shadow-xs dark:text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted/65 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <React.Suspense
            fallback={
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-all hover:bg-muted/65 hover:text-foreground xl:px-2.5 xl:text-sm"
              >
                <BookOpen className="size-3.5 text-primary" />
                <span>Blog</span>
                <BlogNewBadge />
              </Link>
            }
          >
            <DesktopRouteLink
              href="/blog"
              label="Blog"
              icon={<BookOpen className="size-3.5 text-primary" />}
              badge={<BlogNewBadge />}
            />
          </React.Suspense>
          <React.Suspense
            fallback={
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-all hover:bg-muted/65 hover:text-foreground xl:px-2.5 xl:text-sm"
              >
                <FileText className="size-3.5 text-primary" />
                <span>Resume</span>
              </Link>
            }
          >
            <DesktopRouteLink
              href="/resume"
              label="Resume"
              icon={<FileText className="size-3.5 text-primary" />}
            />
          </React.Suspense>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="h-8 gap-1.5 rounded-xl border-border/75 bg-background/60 px-2.5 font-mono text-xs text-muted-foreground backdrop-blur-md hover:border-primary/45 hover:text-foreground"
            aria-label="Open command palette"
          >
            <Search className="size-3.5 text-primary" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-md border border-border bg-muted/80 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground xl:inline">
              Ctrl K
            </kbd>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="rounded-xl border border-border/70 bg-background/45 hover:border-primary/45"
          >
            <Sun className="hidden size-4 text-cyber-cyan dark:block" />
            <Moon className="block size-4 text-primary dark:hidden" />
          </Button>

          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden rounded-xl font-semibold shadow-sm shadow-primary/25 sm:inline-flex",
            )}
          >
            Hire Me
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setMobileOpen(true)}
            className="rounded-xl border border-border/70 bg-background/60 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="w-72 border-l border-border/80 p-6 glass-surface"
        >
          <SheetHeader className="p-0 text-left">
            <SheetTitle className="flex items-center gap-2.5 font-heading text-base font-bold">
              <Image
                src="/logo.png"
                alt={`${PROFILE.name} logo`}
                width={28}
                height={28}
                className="size-7 rounded-lg border border-primary/35 object-cover"
              />
              {PROFILE.name}
            </SheetTitle>
            <SheetDescription className="text-xs">
              {PROFILE.shortRole}
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  activeId === item.id
                    ? "bg-primary/12 text-primary dark:text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <React.Suspense
              fallback={
                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="size-4" />
                    <span>Blog</span>
                  </span>
                  <BlogNewBadge />
                </Link>
              }
            >
              <MobileRouteLink
                href="/blog"
                label="Blog"
                icon={<BookOpen className="size-4" />}
                badge={<BlogNewBadge />}
                onNavigate={() => setMobileOpen(false)}
              />
            </React.Suspense>
            <React.Suspense
              fallback={
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10"
                >
                  <FileText className="size-4" />
                  <span>Resume / CV (PDF)</span>
                </Link>
              }
            >
              <MobileRouteLink
                href="/resume"
                label="Resume / CV (PDF)"
                icon={<FileText className="size-4" />}
                onNavigate={() => setMobileOpen(false)}
              />
            </React.Suspense>
          </div>

          <div className="mt-6 border-t border-border/70 pt-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Connect
            </p>
            <div className="flex items-center gap-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon-sm" }),
                    "rounded-xl",
                  )}
                >
                  <SocialPlatformIcon platform={social.key} className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
