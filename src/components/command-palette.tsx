"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  Link2,
  Mail,
  Moon,
  Phone,
  Sparkles,
  Sun,
  User,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import { CURATED_PROJECTS } from "@/data/projects";
import type { BlogCommandItem } from "@/types/blog";
import { useCommandPalette } from "@/components/providers/app-providers";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { SocialPlatformIcon, WhatsAppIcon } from "@/components/ui-custom/social-icons";

const NAV_DESTINATIONS = [
  { id: "top", label: "Top / Hero", icon: Compass, shortcut: "G H" },
  { id: "about", label: "About", icon: User, shortcut: "G A" },
  { id: "projects", label: "Projects", icon: FolderGit2, shortcut: "G P" },
  { id: "experience", label: "Experience & Education", icon: Briefcase, shortcut: "G E" },
  { id: "skills", label: "Skills & Tech Stack", icon: Code2, shortcut: "G S" },
  { id: "work-with-me", label: "Work With Me (Remote · Relocation · Freelance)", icon: Globe, shortcut: "G W" },
  { id: "contact", label: "Contact", icon: Mail, shortcut: "G C" },
];

interface CommandPaletteProps {
  posts?: BlogCommandItem[];
}

export function CommandPalette({ posts = [] }: CommandPaletteProps) {
  const router = useRouter();
  const { open, setOpen } = useCommandPalette();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  const navigateTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/#${id}`);
    }
  };

  const openRoute = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const openResume = () => openRoute("/resume");

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success("Email copied to clipboard", {
        description: PROFILE.email,
      });
    } catch {
      toast.error("Could not copy email automatically.");
    }
  };

  const copyPhone = async () => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      toast.success("Phone number copied to clipboard", {
        description: PROFILE.phone,
      });
    } catch {
      toast.error("Could not copy phone number automatically.");
    }
  };

  const copyPortfolioUrl = async () => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Portfolio link copied!");
    } catch {
      toast.error("Could not copy link.");
    }
  };

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    setOpen(false);
    toast.success(`Switched to ${next} mode`);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command Palette"
      description="Search sections, projects, quick actions, and social links."
      className="max-w-xl border border-border/80 bg-popover/95 shadow-2xl backdrop-blur-xl"
    >
      <Command className="bg-transparent">
        <CommandInput placeholder="Type a command, project, or section..." />
        <CommandList className="max-h-96">
          <CommandEmpty>No matching commands or projects found.</CommandEmpty>

          <CommandGroup heading="Navigate">
            {NAV_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.id}
                  value={`navigate ${item.label}`}
                  onSelect={() => navigateTo(item.id)}
                >
                  <Icon className="text-primary" />
                  <span>{item.label}</span>
                  <CommandShortcut>{item.shortcut}</CommandShortcut>
                </CommandItem>
              );
            })}
            <CommandItem
              value="navigate blog engineering articles writing"
              onSelect={() => openRoute("/blog")}
            >
              <BookOpen className="text-primary" />
              <span>Blog &amp; Engineering Articles</span>
              <CommandShortcut>G B</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          {posts.length > 0 ? (
            <>
              <CommandSeparator />

              <CommandGroup heading="Blog Articles">
                {posts.map((post) => (
                  <CommandItem
                    key={post.slug}
                    value={`blog ${post.title} ${post.category} ${post.tags.join(" ")}`}
                    onSelect={() => openRoute(`/blog/${post.slug}`)}
                  >
                    <BookOpen className="text-cyber-cyan" />
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                      <span className="truncate font-medium">{post.title}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {post.readingTime}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          ) : null}

          <CommandSeparator />

          <CommandGroup heading="Featured Projects">
            {CURATED_PROJECTS.map((project) => {
              const targetUrl = project.liveUrl ?? project.githubUrl;
              return (
                <CommandItem
                  key={project.id}
                  value={`project ${project.title} ${project.category} ${project.stack.join(" ")}`}
                  onSelect={() =>
                    targetUrl ? openExternal(targetUrl) : navigateTo("projects")
                  }
                >
                  <Sparkles className="text-cyber-cyan" />
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate font-medium">{project.title}</span>
                    <span className="shrink-0 font-mono text-[11px] uppercase text-muted-foreground">
                      {project.liveUrl
                        ? "Live Demo"
                        : project.githubUrl
                          ? "GitHub"
                          : "Enterprise"}
                    </span>
                  </div>
                  <ExternalLink className="size-3.5 text-muted-foreground" />
                </CommandItem>
              );
            })}
            <CommandItem
              value="navigate blog engineering articles writing"
              onSelect={() => openRoute("/blog")}
            >
              <BookOpen className="text-primary" />
              <span>Blog &amp; Engineering Articles</span>
              <CommandShortcut>G B</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          {posts.length > 0 ? (
            <>
              <CommandSeparator />

              <CommandGroup heading="Blog Articles">
                {posts.map((post) => (
                  <CommandItem
                    key={post.slug}
                    value={`blog ${post.title} ${post.category} ${post.tags.join(" ")}`}
                    onSelect={() => openRoute(`/blog/${post.slug}`)}
                  >
                    <BookOpen className="text-cyber-cyan" />
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                      <span className="truncate font-medium">{post.title}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {post.readingTime}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          ) : null}

          <CommandSeparator />

          <CommandGroup heading="Quick Actions">
            <CommandItem value="toggle theme dark light mode" onSelect={toggleTheme}>
              <Sun className="hidden dark:block text-primary" />
              <Moon className="block dark:hidden text-primary" />
              <span>Toggle Color Theme (Dark / Light)</span>
              <CommandShortcut>Theme</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="resume cv pdf print download"
              onSelect={openResume}
            >
              <FileText className="text-primary" />
              <span>View / Print Resume (ATS PDF)</span>
              <CommandShortcut>/resume</CommandShortcut>
            </CommandItem>
            <CommandItem
              value="whatsapp chat hire work message phone"
              onSelect={() => openExternal(PROFILE.whatsappUrl)}
            >
              <WhatsAppIcon className="size-4 text-emerald-500" />
              <span>Chat on WhatsApp (Hiring &amp; Work)</span>
              <CommandShortcut>WhatsApp</CommandShortcut>
            </CommandItem>
            <CommandItem value="copy phone number call" onSelect={copyPhone}>
              <Phone className="text-cyber-cyan" />
              <span>Copy Phone ({PROFILE.phone})</span>
              <CommandShortcut>Copy</CommandShortcut>
            </CommandItem>
            <CommandItem value="copy email address contact" onSelect={copyEmail}>
              <Copy className="text-primary" />
              <span>Copy Email ({PROFILE.email})</span>
              <CommandShortcut>Copy</CommandShortcut>
            </CommandItem>
            <CommandItem value="copy portfolio url link" onSelect={copyPortfolioUrl}>
              <Link2 className="text-primary" />
              <span>Copy Portfolio Link</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Profiles & Links">
            {PROFILE.socials.map((social) => (
              <CommandItem
                key={social.key}
                value={`social ${social.label} ${social.handle}`}
                onSelect={() => openExternal(social.href)}
              >
                <SocialPlatformIcon platform={social.key} className="size-4 text-primary" />
                <span>{social.label}</span>
                <CommandShortcut>{social.handle}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
