"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Hover lift + cursor spotlight. Disable for forms and static content. */
  interactive?: boolean;
}

export function SpotlightCard({
  children,
  className,
  onPointerMove,
  interactive = true,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (el && interactive) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      }
      onPointerMove?.(event);
    },
    [interactive, onPointerMove],
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      data-interactive={interactive ? "true" : "false"}
      className={cn(
        "spotlight-card glass-panel rounded-2xl border border-border/80",
        interactive &&
          "transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
