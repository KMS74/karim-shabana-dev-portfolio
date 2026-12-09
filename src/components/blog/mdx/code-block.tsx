"use client";

import * as React from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  FileCode2,
  FileText,
  Palette,
  Terminal,
  WrapText,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

const COLLAPSE_LINE_THRESHOLD = 28;

const LANGUAGE_META: Record<
  string,
  {
    label: string;
    short: string;
    kind: "code" | "db" | "shell" | "style" | "text";
  }
> = {
  ts: { label: "TypeScript", short: "TS", kind: "code" },
  typescript: { label: "TypeScript", short: "TS", kind: "code" },
  tsx: { label: "TypeScript JSX", short: "TSX", kind: "code" },
  js: { label: "JavaScript", short: "JS", kind: "code" },
  javascript: { label: "JavaScript", short: "JS", kind: "code" },
  jsx: { label: "JavaScript JSX", short: "JSX", kind: "code" },
  sql: { label: "PostgreSQL", short: "SQL", kind: "db" },
  css: { label: "CSS", short: "CSS", kind: "style" },
  scss: { label: "SCSS", short: "SCSS", kind: "style" },
  lua: { label: "Redis Lua", short: "LUA", kind: "code" },
  bash: { label: "Bash", short: "SH", kind: "shell" },
  sh: { label: "Shell", short: "SH", kind: "shell" },
  shell: { label: "Shell", short: "SH", kind: "shell" },
  json: { label: "JSON", short: "JSON", kind: "code" },
  yaml: { label: "YAML", short: "YAML", kind: "code" },
  yml: { label: "YAML", short: "YAML", kind: "code" },
  html: { label: "HTML", short: "HTML", kind: "code" },
  md: { label: "Markdown", short: "MD", kind: "text" },
  mdx: { label: "MDX", short: "MDX", kind: "text" },
  text: { label: "Plain Text", short: "TXT", kind: "text" },
  plaintext: { label: "Plain Text", short: "TXT", kind: "text" },
};

function LanguageIcon({
  kind,
  className,
}: {
  kind: "code" | "db" | "shell" | "style" | "text";
  className?: string;
}) {
  switch (kind) {
    case "db":
      return <Database className={className} />;
    case "shell":
      return <Terminal className={className} />;
    case "style":
      return <Palette className={className} />;
    case "text":
      return <FileText className={className} />;
    default:
      return <FileCode2 className={className} />;
  }
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function countCodeLines(node: React.ReactNode): number {
  let count = 0;

  const walk = (current: React.ReactNode) => {
    if (Array.isArray(current)) {
      for (const item of current) walk(item);
      return;
    }
    if (!React.isValidElement<Record<string, unknown>>(current)) return;

    if ("data-line" in current.props) {
      count += 1;
      return;
    }

    if (current.props.children) {
      walk(current.props.children as React.ReactNode);
    }
  };

  walk(node);
  return count;
}

interface CodeFigureProps extends React.ComponentPropsWithoutRef<"figure"> {
  "data-rehype-pretty-code-figure"?: string;
}

export function CodeFigure({ children, className, ...props }: CodeFigureProps) {
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);
  const [wordWrap, setWordWrap] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  const childArray = React.Children.toArray(children);

  let title = "";
  let language = "plaintext";
  const bodyChildren: React.ReactNode[] = [];

  for (const child of childArray) {
    if (React.isValidElement<Record<string, unknown>>(child)) {
      if ("data-rehype-pretty-code-title" in child.props) {
        title = extractText(child.props.children as React.ReactNode).trim();
        if (typeof child.props["data-language"] === "string") {
          language = child.props["data-language"];
        }
        continue;
      }

      if (typeof child.props["data-language"] === "string") {
        language = child.props["data-language"];
      }
    }

    bodyChildren.push(child);
  }

  const normalizedLang = language.toLowerCase();
  const meta = LANGUAGE_META[normalizedLang] ?? {
    label: normalizedLang.toUpperCase(),
    short: normalizedLang.toUpperCase(),
    kind: "code" as const,
  };

  const lineCount = React.useMemo(
    () => countCodeLines(bodyChildren),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [children],
  );
  const isCollapsible = lineCount > COLLAPSE_LINE_THRESHOLD;

  const handleCopy = async () => {
    const preEl = bodyRef.current?.querySelector("pre");
    const codeText = preEl?.textContent ?? "";
    if (!codeText.trim()) return;

    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      toast.success("Code copied to clipboard");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy code to clipboard.");
    }
  };

  return (
    <figure
      {...props}
      data-word-wrap={wordWrap ? "true" : "false"}
      className={cn(
        "not-prose group/code my-7 overflow-hidden rounded-2xl border border-border/85 shadow-[0_14px_34px_-22px_oklch(0_0_0/42%)]",
        className,
      )}
    >
      {/* Unified IDE-Style Window Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border/75 bg-muted/65 px-3.5 py-2.5 backdrop-blur-sm sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Subtle decorative window dots */}
          <span
            aria-hidden="true"
            className="hidden items-center gap-1.5 sm:inline-flex"
          >
            <span className="size-2.5 rounded-full bg-primary/55" />
            <span className="size-2.5 rounded-full bg-cyber-cyan/55" />
            <span className="size-2.5 rounded-full bg-cyber-aurora/55" />
          </span>

          <span className="hidden h-3.5 w-px bg-border/80 sm:inline-block" />

          <LanguageIcon
            kind={meta.kind}
            className="size-3.5 shrink-0 text-primary"
          />

          <span className="truncate font-mono text-xs font-semibold text-foreground/90">
            {title || meta.label}
          </span>

          {title &&
          normalizedLang !== "plaintext" &&
          normalizedLang !== "text" ? (
            <span className="hidden shrink-0 rounded-md border border-border/80 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:inline-flex">
              {meta.short}
            </span>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWordWrap((prev) => !prev)}
            aria-pressed={wordWrap}
            aria-label={wordWrap ? "Disable word wrap" : "Enable word wrap"}
            title={wordWrap ? "Disable word wrap" : "Toggle word wrap"}
            className={cn(
              "inline-flex h-7 items-center gap-1 rounded-lg border px-2 font-mono text-[11px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              wordWrap
                ? "border-primary/50 bg-primary/15 text-primary dark:text-accent-foreground"
                : "border-border/80 bg-background/60 text-muted-foreground hover:border-primary/45 hover:text-foreground",
            )}
          >
            <WrapText className="size-3.5" />
            <span className="hidden md:inline">Wrap</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Code copied" : "Copy code to clipboard"}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              copied
                ? "border-accent-success/55 bg-accent-success/15 text-accent-success"
                : "border-border/80 bg-background/60 text-muted-foreground hover:border-primary/45 hover:text-foreground",
            )}
          >
            {copied ? (
              <>
                <Check className="size-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Viewport */}
      <div
        ref={bodyRef}
        className={cn(
          "relative bg-[oklch(0.988_0.004_268)] dark:bg-[oklch(0.105_0.016_268)]",
          isCollapsible && !expanded && "max-h-110 overflow-hidden",
        )}
      >
        {bodyChildren}

        {isCollapsible && !expanded ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-[oklch(0.988_0.004_268)] via-[oklch(0.988_0.004_268/85%)] to-transparent pb-3 dark:from-[oklch(0.105_0.016_268)] dark:via-[oklch(0.105_0.016_268/85%)]">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-primary/40 bg-background/90 px-3.5 py-1.5 font-mono text-xs font-semibold text-primary shadow-sm backdrop-blur-md transition-all hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-accent-foreground"
            >
              <ChevronDown className="size-3.5" />
              <span>Expand full snippet ({lineCount} lines)</span>
            </button>
          </div>
        ) : null}
      </div>

      {isCollapsible && expanded ? (
        <div className="flex items-center justify-center border-t border-border/60 bg-muted/40 py-2">
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronUp className="size-3.5" />
            <span>Collapse snippet</span>
          </button>
        </div>
      ) : null}
    </figure>
  );
}
