"use client";

import * as React from "react";
import { Clock, MapPin } from "lucide-react";

import { PROFILE } from "@/data/profile";

export function TimezoneClock() {
  const [cairoTime, setCairoTime] = React.useState<string>("");

  React.useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const update = () => setCairoTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <MapPin className="size-3.5 text-primary" />
          {PROFILE.location}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-foreground">
          <Clock className="size-3.5 text-primary" />
          {cairoTime ? `${cairoTime} EET` : PROFILE.timezone}
        </span>
      </div>
      <p className="font-mono text-[11px] text-muted-foreground">
        Overlap: EU (0–1h) · GCC (+1–2h) · US East (4+ hrs)
      </p>
    </div>
  );
}
