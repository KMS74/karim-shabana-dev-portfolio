import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { PROFILE } from "@/data/profile";
import { getBlogCommandItems } from "@/lib/blog";
import { buildRootJsonLd, HOME_SEO, serializeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";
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

const siteUrl = SITE_URL;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090a14" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: `${PROFILE.name} Portfolio`,
  title: {
    default: HOME_SEO.title,
    template: `%s | ${PROFILE.name}`,
  },
  description: HOME_SEO.description,
  category: "technology",
  classification: "Software Engineering Portfolio",
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/feed.xml`,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    yandex: process.env.YANDEX_SITE_VERIFICATION?.trim() || undefined,
    other: process.env.BING_SITE_VERIFICATION?.trim()
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION.trim() }
      : undefined,
  },
  keywords: [
    "Karim Shabana",
    "KMS74",
    "Remote Software Engineer",
    "Remote Frontend Developer",
    "Remote Full-Stack Developer",
    "Freelance Next.js Developer",
    "Relocation Software Engineer Europe",
    "Relocation Software Engineer UAE KSA",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Spring Boot",
    "PostgreSQL",
    "IT-RANKS Technology",
    "ITI Open Source",
  ],
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  formatDetection: {
    email: true,
    telephone: true,
    address: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    siteName: `${PROFILE.name} — Software Engineer`,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO.title,
    description: HOME_SEO.description,
  },
};

const jsonLd = buildRootJsonLd();

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const blogPosts = await getBlogCommandItems();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-clip bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        {/* Fixed ambient backdrop (kept light for scroll performance) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-48 left-[10%] h-120 w-120 rounded-full bg-primary/12 blur-[120px] dark:bg-primary/16" />
          <div className="absolute top-[35%] -right-32 h-105 w-105 rounded-full bg-cyber-cyan/10 blur-[120px] dark:bg-cyber-cyan/12" />
        </div>

        <AppProviders>
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <CommandPalette posts={blogPosts} />
          <WhatsAppFloat />
          <Toaster position="bottom-left" richColors />
        </AppProviders>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
