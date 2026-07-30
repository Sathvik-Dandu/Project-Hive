import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MessageCircle, Github } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "@/lib/site-data";

const quickLinks = [
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/portfolio" },
  { label: "Research Papers", to: "/research-papers" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

const resources = [
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Request a Quote", to: "/quote" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-glass-border bg-surface-2/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            End-to-end academic project development and research support — from your first idea to
            your final presentation.
          </p>
          <div className="flex gap-2">
            {[
              { icon: Mail, href: `mailto:${CONTACT.email}`, label: "Email" },
              { icon: Linkedin, href: CONTACT.link, label: "LinkedIn" },
              { icon: Github, href: CONTACT.link, label: "GitHub" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-glass-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Resources
          </h3>
          <ul className="mt-4 space-y-2.5">
            {resources.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-primary">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-glass-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Project Hive. All Rights Reserved.</p>
          <p className="font-medium tracking-wide">
            PROJECTS · RESEARCH PAPERS · DOCUMENTATION · COMPLETE GUIDANCE
          </p>
        </div>
      </div>
    </footer>
  );
}