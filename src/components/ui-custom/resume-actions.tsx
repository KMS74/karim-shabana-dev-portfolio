"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Check, Copy, Printer } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";

export function ResumeActions() {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
    const previousTitle = document.title;
    const filenameTitle = `${PROFILE.name.replace(/\s+/g, "_")}_Resume`;

    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };

    document.title = filenameTitle;
    window.addEventListener("afterprint", restoreTitle);
    window.print();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: PROFILE.email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email.");
    }
  };

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "-ml-2 gap-1.5 rounded-xl text-muted-foreground hover:text-foreground",
        )}
      >
        <ArrowLeft className="size-4" />
        <span>Back to portfolio</span>
      </Link>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopyEmail}
          className="gap-1.5 rounded-xl"
        >
          {copied ? (
            <Check className="size-3.5 text-primary" />
          ) : (
            <Copy className="size-3.5" />
          )}
          <span>{copied ? "Copied" : "Copy email"}</span>
        </Button>

        <Button
          type="button"
          size="sm"
          onClick={handlePrint}
          className="gap-2 rounded-xl font-semibold shadow-sm shadow-primary/20"
        >
          <Printer className="size-4" />
          <span>Print / Save PDF</span>
        </Button>
      </div>
    </div>
  );
}
