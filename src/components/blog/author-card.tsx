import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";

export function AuthorCard() {
  return (
    <div className="rounded-2xl border border-border/80 p-5 glass-panel sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <Image
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            width={64}
            height={64}
            className="size-14 shrink-0 rounded-2xl border border-primary/35 object-cover shadow-sm sm:size-16"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-base font-bold text-foreground sm:text-lg">
                {PROFILE.name}
              </p>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary dark:text-accent-foreground">
                {PROFILE.shortRole}
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {PROFILE.bio}
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-primary" />
              {PROFILE.location} · {PROFILE.availability}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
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
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "gap-1.5 rounded-xl font-semibold",
            )}
          >
            <span>Work with me</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
