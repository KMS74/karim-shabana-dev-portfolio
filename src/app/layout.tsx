import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";

import { PROFILE } from "@/data/profile";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgressBar } from "@/components/ui-custom/scroll-progress";
import { WhatsAppFloat } from "@/components/ui-custom/whatsapp-float";
import { Toaster } from "@/components/ui/sonner";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://karimshabana.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.bio,
  keywords: [
    "Karim Shabana",
    "KMS74",
    "Software Engineer",
    "Frontend Developer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Spring Boot",
    "shadcn/ui",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.bio,
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.bio,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="relative flex min-h-full flex-col bg-background text-foreground overflow-x-clip">
        {/* Fixed Ambient Aurora Backdrop for Frosted Glass Refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-[12%] h-[520px] w-[520px] rounded-full bg-primary/18 blur-[140px] dark:bg-primary/20" />
          <div className="absolute top-[28%] -right-24 h-[460px] w-[460px] rounded-full bg-cyber-cyan/14 blur-[140px] dark:bg-cyber-cyan/16" />
          <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[520px] rounded-full bg-cyber-aurora/10 blur-[150px] dark:bg-cyber-aurora/14" />
        </div>

        <AppProviders>
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CommandPalette />
          <WhatsAppFloat />
          <Toaster position="bottom-left" richColors />
        </AppProviders>
      </body>
    </html>
  );
}
