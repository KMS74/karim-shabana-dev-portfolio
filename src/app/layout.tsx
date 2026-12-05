import type { Metadata, Viewport } from "next";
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
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.bio,
  category: "technology",
  classification: "Software Engineering Portfolio",
  alternates: {
    canonical: "/",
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
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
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
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.bio,
    siteName: `${PROFILE.name} — Software Engineer`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.title}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: PROFILE.bio,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.title}`,
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: PROFILE.name,
      alternateName: PROFILE.handle,
      url: siteUrl,
      image: PROFILE.avatarUrl,
      jobTitle: PROFILE.title,
      description: PROFILE.bio,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      worksFor: {
        "@type": "Organization",
        name: PROFILE.currentCompany,
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Information Technology Institute (ITI)",
        },
        {
          "@type": "EducationalOrganization",
          name: "Minufiya University",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
      knowsLanguage: ["English", "Arabic"],
      sameAs: [
        PROFILE.links.github,
        PROFILE.links.linkedin,
        PROFILE.links.devto,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${PROFILE.name} — ${PROFILE.title}`,
      description: PROFILE.bio,
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-US",
    },
  ],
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
      <body className="relative flex min-h-full flex-col overflow-x-clip bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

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
