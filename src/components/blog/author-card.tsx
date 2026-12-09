import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { DEFAULT_AUTHOR_ID, getAuthorById } from "@/data/authors";
import type { BlogAuthor } from "@/types/blog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";

interface AuthorCardProps {
  author?: BlogAuthor;
}

export function AuthorCard({ author = getAuthorById() }: AuthorCardProps) {
  const isDefaultAuthor = author.id === DEFAULT_AUTHOR_ID;

  return (
    <div className="rounded-2xl border border-border/80 p-5 glass-panel sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <Image
            src={author.avatarUrl}
            alt={author.name}
            width={64}
            height={64}
            className="size-14 shrink-0 rounded-2xl border border-primary/35 object-cover shadow-sm sm:size-16"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-base font-bold text-foreground sm:text-lg">
                {author.name}
              </p>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary dark:text-accent-foreground">
                {author.role}
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {author.bio}
            </p>
            {author.location ? (
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-primary" />
                {author.location}
                {author.availability ? ` · ${author.availability}` : null}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          {author.socials?.map((social) => (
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
          {isDefaultAuthor ? (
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
          ) : author.url ? (
            <a
              href={author.url}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "gap-1.5 rounded-xl font-semibold",
              )}
            >
              <span>Author profile</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
