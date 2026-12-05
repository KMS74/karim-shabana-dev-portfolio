"use client";

import * as React from "react";
import { Clock } from "lucide-react";

const OVERLAP_ZONES = [
  { label: "Europe (CET)", diff: "0–1h diff" },
  { label: "GCC (KSA/UAE)", diff: "+1–2h" },
  { label: "US East (EST)", diff: "4+ hrs overlap" },
];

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
    <div className="space-y-3 rounded-xl border border-border/70 bg-background/50 p-3.5 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground">
          <Clock className="size-3.5 text-cyber-cyan" />
          Cairo Local Time
        </span>
        <span className="font-mono text-xs font-semibold text-foreground">
          {cairoTime ? `${cairoTime} EET` : "EET (UTC+2)"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {OVERLAP_ZONES.map((zone) => (
          <div
            key={zone.label}
            className="rounded-lg border border-border/60 bg-card/60 px-2 py-1.5 text-center"
          >
            <p className="truncate font-mono text-[10px] font-semibold text-foreground">
              {zone.label}
            </p>
            <p className="font-mono text-[10px] text-primary">{zone.diff}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
