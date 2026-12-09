import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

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
    <div className="rounded-2xl border border-border/80 p-4 glass-panel sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <Image
            src={author.avatarUrl}
            alt={author.name}
            width={56}
            height={56}
            className="size-12 shrink-0 rounded-full border border-border/80 object-cover sm:size-14"
          />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <p className="font-heading text-base font-bold text-foreground">
                {author.name}
              </p>
              <span className="font-mono text-xs text-muted-foreground">
                {author.role}
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {author.bio}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
          {author.socials?.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label}
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon-sm" }),
                "rounded-xl text-muted-foreground hover:text-foreground",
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
                "ml-1 gap-1.5 rounded-xl font-semibold",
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
                "ml-1 gap-1.5 rounded-xl font-semibold",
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
