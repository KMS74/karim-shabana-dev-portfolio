import { ArrowUp } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CommandPaletteTrigger } from "@/components/ui-custom/command-palette-trigger";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-border/70 glass-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2 font-heading text-sm font-bold">
            <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cyber-cyan font-mono text-[11px] font-bold text-primary-foreground">
              {PROFILE.monogram}
            </span>
            <span>{PROFILE.name}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, TypeScript, Tailwind CSS &amp; shadcn/ui · © 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <CommandPaletteTrigger variant="footer" />

          {PROFILE.socials.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label}
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-sm" }),
                "rounded-xl border-border/75 bg-card/55 hover:border-primary/45 hover:text-primary",
              )}
            >
              <SocialPlatformIcon platform={social.key} className="size-4" />
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-sm" }),
              "rounded-xl border border-border/75 hover:border-primary/45 hover:text-primary",
            )}
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
