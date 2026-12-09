import { cn } from "@/lib/utils";
import type { BlogAuthor } from "@/types/blog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface AuthorBylineProps {
  author: BlogAuthor;
  variant?: "compact" | "header";
  className?: string;
}

/**
 * Displays the post author's avatar and name (plus role in header variant).
 */
export function AuthorByline({
  author,
  variant = "compact",
  className,
}: AuthorBylineProps) {
  if (variant === "header") {
    return (
      <div className={cn("inline-flex items-center gap-2.5", className)}>
        <Avatar
          size="lg"
          className="size-9 border border-primary/35 ring-2 ring-primary/10"
        >
          <AvatarImage src={author.avatarUrl} alt={author.name} />
          <AvatarFallback className="font-mono text-xs font-semibold text-primary">
            {author.monogram}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col leading-tight">
          <span className="font-heading text-sm font-semibold text-foreground">
            {author.name}
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {author.role}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Avatar size="sm" className="size-6 border border-primary/30">
        <AvatarImage src={author.avatarUrl} alt={author.name} />
        <AvatarFallback className="font-mono text-[10px] font-semibold text-primary">
          {author.monogram}
        </AvatarFallback>
      </Avatar>
      <span className="font-mono text-xs font-medium text-foreground/90">
        {author.name}
      </span>
    </div>
  );
}
