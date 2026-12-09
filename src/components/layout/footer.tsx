import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { CommandPaletteTrigger } from "@/components/ui-custom/command-palette-trigger";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";

const QUICK_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#work-with-me", label: "Work With Me" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume / CV" },
  { href: "/feed.xml", label: "RSS Feed" },
];

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer
      data-site-footer="true"
      className="relative border-t border-border/70 glass-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/#top"
              className="group inline-flex items-center gap-3 font-heading"
            >
              <Image
                src="/logo.png"
                alt={`${PROFILE.name} logo`}
                width={38}
                height={38}
                className="size-9.5 rounded-xl border border-primary/35 object-cover shadow-sm shadow-primary/20 transition-transform group-hover:scale-105"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-base font-extrabold tracking-tight text-foreground">
                  Karim <span className="text-gradient-cyber">Shabana</span>
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {PROFILE.shortRole}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Building fast, maintainable web applications from interface design
              to production APIs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5 text-primary" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5 text-primary" />
                {PROFILE.timezone}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden pt-1 sm:block">
              <CommandPaletteTrigger variant="footer" />
            </div>
          </div>

          {/* Column 3: Connect */}
          <div className="space-y-4 md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-4 shrink-0 text-primary" />
              <span className="truncate font-mono text-xs">
                {PROFILE.email}
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border/75 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
                >
                  <SocialPlatformIcon
                    platform={social.key}
                    className="size-3.5 text-primary"
                  />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {year}{" "}
            <span className="font-semibold text-foreground">
              {PROFILE.name}
            </span>
            . All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/75 bg-background/50 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
          >
            <ArrowUp className="size-3.5" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
