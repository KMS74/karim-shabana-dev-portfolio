"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Check, Copy, Printer } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui-custom/social-icons";

export function ResumeActions() {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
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
    <div className="print:hidden sticky top-20 z-30 mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 px-4 py-3 glass-surface">
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "gap-2 rounded-xl text-muted-foreground hover:text-foreground",
        )}
      >
        <ArrowLeft className="size-4" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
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
          <span className="hidden sm:inline">Copy Email</span>
        </Button>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer noopener"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "gap-1.5 rounded-xl border-emerald-500/40 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400",
          )}
        >
          <WhatsAppIcon className="size-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <Button
          type="button"
          size="sm"
          onClick={handlePrint}
          className="gap-2 rounded-xl bg-gradient-to-r from-primary to-cyber-cyan font-semibold text-primary-foreground shadow-sm shadow-primary/25 hover:opacity-95"
        >
          <Printer className="size-4" />
          <span>Print / Save PDF</span>
        </Button>
      </div>
    </div>
  );
}
