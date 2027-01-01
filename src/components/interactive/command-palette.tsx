"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowDownRight,
  BookOpen,
  ExternalLink,
  FileText,
  FolderGit2,
  Mail,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useGlobalChrome } from "@/components/layout/smooth-scroll-provider";
import { useCommandKey } from "@/hooks/use-command-key";
import { PERSONAL_INFO, PORTFOLIO_ASSETS } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { NAV_ITEMS } from "@/lib/navigation";

const JOURNEY_SUBSECTIONS = [
  { id: "education", label: "Education", href: "#education" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "leadership", label: "Leadership & Open Source", href: "#leadership" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
] as const;

export function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToTarget,
  } = useGlobalChrome();
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const toggle = React.useCallback(() => {
    setCommandPaletteOpen(!commandPaletteOpen);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  useCommandKey(toggle);

  const navigateSection = (href: string) => {
    setCommandPaletteOpen(false);
    if (isHomePage) {
      scrollToTarget(href);
    } else {
      router.push(`/${href}`);
    }
  };

  const navigateRoute = (href: string) => {
    setCommandPaletteOpen(false);
    router.push(href);
  };

  const openExternal = (url: string) => {
    setCommandPaletteOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <CommandDialog
      open={commandPaletteOpen}
      onOpenChange={setCommandPaletteOpen}
      title="Portfolio Command Palette"
      description="Jump to portfolio sections, featured projects, or verified external profiles."
    >
      <CommandInput placeholder="Jump to section, project, or profile..." />
      <CommandList>
        <CommandEmpty>No matching destinations found.</CommandEmpty>

        <CommandGroup heading="Sections">
          {NAV_ITEMS.map((item) => (
            <CommandItem
              key={item.id}
              value={`section ${item.label}`}
              onSelect={() => navigateSection(item.href)}
            >
              <ArrowDownRight className="h-4 w-4 text-accent" />
              <span className="font-medium text-ink">{item.label}</span>
              <CommandShortcut>{item.href}</CommandShortcut>
            </CommandItem>
          ))}
          {JOURNEY_SUBSECTIONS.map((sub) => (
            <CommandItem
              key={sub.id}
              value={`journey subsection ${sub.label}`}
              onSelect={() => navigateSection(sub.href)}
            >
              <ArrowDownRight className="h-4 w-4 text-ink-subtle" />
              <span className="text-ink-secondary">{sub.label}</span>
              <CommandShortcut>{sub.href}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Project Case Studies">
          {PROJECTS.map((project) => (
            <CommandItem
              key={`cs-${project.slug}`}
              value={`case study ${project.title} ${project.subtitle} ${project.domain}`}
              onSelect={() => navigateRoute(`/projects/${project.slug}`)}
            >
              <BookOpen
                className="h-4 w-4"
                style={{ color: project.accentColor }}
              />
              <span className="font-medium text-ink">{project.title}</span>
              <span className="truncate text-xs text-ink-muted">
                Case Study
              </span>
              <CommandShortcut>/projects/{project.slug}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Featured Projects">
          {PROJECTS.map((project) => (
            <React.Fragment key={project.slug}>
              <CommandItem
                value={`project github ${project.title} ${project.subtitle} ${project.stack.join(" ")}`}
                onSelect={() => openExternal(project.githubUrl)}
              >
                <FolderGit2
                  className="h-4 w-4"
                  style={{ color: project.accentColor }}
                />
                <span className="font-medium text-ink">{project.title}</span>
                <span className="truncate text-xs text-ink-muted">
                  GitHub Repository
                </span>
                <CommandShortcut>
                  <ExternalLink className="inline h-3 w-3" />
                </CommandShortcut>
              </CommandItem>
              {project.liveUrl && (
                <CommandItem
                  value={`project live ${project.liveLabel} ${project.title} ${project.subtitle}`}
                  onSelect={() => openExternal(project.liveUrl!)}
                >
                  <ExternalLink
                    className="h-4 w-4"
                    style={{ color: project.accentColor }}
                  />
                  <span className="font-medium text-ink">{project.title}</span>
                  <span className="truncate text-xs text-ink-muted">
                    {project.liveLabel}
                  </span>
                  <CommandShortcut>Live</CommandShortcut>
                </CommandItem>
              )}
            </React.Fragment>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Profiles & Actions">
          <CommandItem
            value="github profile code repositories"
            onSelect={() => openExternal(PERSONAL_INFO.githubUrl)}
          >
            <ExternalLink className="h-4 w-4 text-ink-muted" />
            <span>GitHub Profile</span>
            <CommandShortcut>{PERSONAL_INFO.githubHandle}</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="linkedin profile career"
            onSelect={() => openExternal(PERSONAL_INFO.linkedinUrl)}
          >
            <ExternalLink className="h-4 w-4 text-ink-muted" />
            <span>LinkedIn Profile</span>
            <CommandShortcut>External</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="email contact atharva"
            onSelect={() => {
              setCommandPaletteOpen(false);
              window.location.href = `mailto:${PERSONAL_INFO.email}`;
            }}
          >
            <Mail className="h-4 w-4 text-ink-muted" />
            <span>Email {PERSONAL_INFO.name}</span>
            <CommandShortcut>mailto</CommandShortcut>
          </CommandItem>
          {PORTFOLIO_ASSETS.resumePdfUrl && (
            <CommandItem
              value="resume cv pdf download"
              onSelect={() => openExternal(PORTFOLIO_ASSETS.resumePdfUrl!)}
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>View Resume PDF</span>
              <CommandShortcut>PDF</CommandShortcut>
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
