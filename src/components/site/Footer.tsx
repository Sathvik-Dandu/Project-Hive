import { Mail } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "@/lib/site-data";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Project development", href: "/#services" },
      { label: "Research papers", href: "/#pricing" },
      { label: "Complete package", href: "/#pricing" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "How it works", href: "/#workflow" },
      { label: "Projects", href: "/#portfolio" },
      { label: "FAQ", href: "/#faq" },
      { label: "Request a quote", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-ink bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo tone="light" />
          <p className="mt-5 max-w-[26rem] text-base leading-relaxed text-white/70">
            Academic projects, research papers and presentations for college students, from your
            first idea to your final viva.
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-6 inline-flex items-center gap-2 break-all font-semibold text-honey underline decoration-honey/40 decoration-2 underline-offset-4 hover:decoration-honey"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {CONTACT.email}
          </a>
        </div>

        {columns.map((col) => (
          <nav key={col.title} className="md:col-span-3" aria-label={col.title}>
            <h3 className="font-display text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/70 transition-colors hover:text-honey">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Project Hive</p>
          <p>{CONTACT.location}</p>
        </div>
      </div>
    </footer>
  );
}
