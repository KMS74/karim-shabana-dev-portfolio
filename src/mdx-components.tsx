import type * as React from "react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Callout } from "@/components/blog/mdx/callout";
import { CodeFigure } from "@/components/blog/mdx/code-block";
import { Figure } from "@/components/blog/mdx/figure";
import { Kbd } from "@/components/blog/mdx/kbd";
import { LinkCard } from "@/components/blog/mdx/link-card";
import { PostReferences } from "@/components/blog/post-references";
import { MdxHeading } from "@/components/blog/mdx/mdx-heading";
import { MdxTab, MdxTabs } from "@/components/blog/mdx/mdx-tabs";
import {
  MdxTable,
  MdxTableBody,
  MdxTableCell,
  MdxTableHead,
  MdxTableHeader,
  MdxTableRow,
} from "@/components/blog/mdx/mdx-table";
import { Step, Steps } from "@/components/blog/mdx/steps";

const components: MDXComponents = {
  h2: (props) => <MdxHeading as="h2" {...props} />,
  h3: (props) => <MdxHeading as="h3" {...props} />,
  h4: (props) => <MdxHeading as="h4" {...props} />,
  figure: (props: React.ComponentPropsWithoutRef<"figure"> & Record<string, unknown>) =>
    "data-rehype-pretty-code-figure" in props ? (
      <CodeFigure {...props} />
    ) : (
      <figure {...props} />
    ),
  a: ({ href = "", children, ...props }) => {
    const isExternal = /^https?:\/\//i.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-baseline gap-0.5 font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
          {...props}
        >
          <span>{children}</span>
          <ArrowUpRight className="inline size-3.5 shrink-0 translate-y-0.5" />
        </a>
      );
    }

    if (href.startsWith("#")) {
      return (
        <a
          href={href}
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
        {...props}
      >
        {children}
      </Link>
    );
  },
  table: MdxTable,
  thead: MdxTableHead,
  tbody: MdxTableBody,
  tr: MdxTableRow,
  th: MdxTableHeader,
  td: MdxTableCell,
  hr: () => (
    <hr className="my-10 h-px border-0 bg-linear-to-r from-transparent via-border to-transparent" />
  ),
  img: ({ src = "", alt = "" }) => (
    <Figure src={src} alt={alt || "Article illustration"} caption={alt || undefined} />
  ),
  Callout,
  Figure,
  MdxTabs,
  MdxTab,
  Steps,
  Step,
  LinkCard,
  PostReferences,
  Kbd,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
