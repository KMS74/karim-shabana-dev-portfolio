"use client";

import * as React from "react";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";

import { PROFILE } from "@/data/profile";
import { ErrorFallback } from "@/components/ui-custom/error-fallback";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  React.useEffect(() => {
    try {
      const root = document.documentElement;
      const stored = window.localStorage.getItem("theme");
      const isLight =
        stored === "light" ||
        (stored === "system" &&
          !window.matchMedia("(prefers-color-scheme: dark)").matches);

      root.classList.toggle("dark", !isLight);
      root.classList.toggle("light", isLight);
    } catch {
      // Ignore storage access errors in restricted environments.
    }
  }, []);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-clip bg-background text-foreground antialiased">
        <title>{`Application Error | ${PROFILE.name}`}</title>

        {/* Ambient backdrop matching RootLayout */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-48 left-[10%] h-120 w-120 rounded-full bg-primary/12 blur-[120px] dark:bg-primary/16" />
          <div className="absolute top-[35%] -right-32 h-105 w-105 rounded-full bg-cyber-cyan/10 blur-[120px] dark:bg-cyber-cyan/12" />
        </div>

        <main className="flex flex-1 flex-col justify-center">
          <ErrorFallback
            error={error}
            onRetry={retry}
            code="500 · Application Error"
            title="Critical application error."
            description="A root-level error prevented the application from rendering. Try reloading the view or return to the home page."
          />
        </main>
      </body>
    </html>
  );
}
