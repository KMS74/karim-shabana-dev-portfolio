"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Search, Sun } from "lucide-react";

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
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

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
    <header className="sticky top-0 z-40 w-full border-b border-border/70 glass-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-xs font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline-block">
            karim<span className="text-primary">.dev</span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/12 text-primary"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="h-8 gap-2 border-border/80 bg-background/60 px-2.5 font-mono text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
            aria-label="Open command palette"
          >
            <Search className="size-3.5 text-primary" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              Ctrl K
            </kbd>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="border border-border/70 bg-background/50 hover:border-primary/40"
          >
            <Sun className="size-4 hidden dark:block text-primary" />
            <Moon className="size-4 block dark:hidden text-foreground" />
          </Button>

          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden sm:inline-flex font-medium",
            )}
          >
            Hire Me
          </a>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setMobileOpen(true)}
            className="md:hidden border border-border/70"
            aria-label="Open navigation menu"
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-72 border-l border-border bg-background p-6">
          <SheetHeader className="p-0 text-left">
            <SheetTitle className="flex items-center gap-2 font-mono text-base">
              <span className="flex size-7 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                {PROFILE.monogram}
              </span>
              {PROFILE.name}
            </SheetTitle>
            <SheetDescription className="text-xs">
              {PROFILE.shortRole}
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeId === item.id
                    ? "bg-primary/12 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-6 border-t border-border pt-5">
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
