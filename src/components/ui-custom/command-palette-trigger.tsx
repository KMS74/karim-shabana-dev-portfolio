"use client";

import { Command, Terminal } from "lucide-react";
import { useCommandPalette } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";

interface CommandPaletteTriggerProps {
  variant?: "hero" | "footer";
}

export function CommandPaletteTrigger({
  variant = "hero",
}: CommandPaletteTriggerProps) {
  const { setOpen } = useCommandPalette();

  if (variant === "footer") {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
      >
        <Terminal className="size-3.5 text-primary" />
        <span>
          Press <kbd className="text-foreground">Ctrl+K</kbd>
        </span>
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="lg"
      onClick={() => setOpen(true)}
      className="h-11 gap-2 rounded-xl border border-dashed border-border/80 px-4 font-mono text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
    >
      <Command className="size-3.5 text-primary" />
      <span>Quick Jump (Ctrl+K)</span>
    </Button>
  );
}
