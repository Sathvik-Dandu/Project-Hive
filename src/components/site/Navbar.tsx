import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "How it works", href: "/#workflow" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#portfolio" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open
          ? "glass-panel border-x-0 border-t-0 shadow-elevated"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-ink/75 transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/#contact"
            className="press hidden rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-white [box-shadow:0_4px_0_0_var(--honey-deep)] hover:[box-shadow:0_6px_0_0_var(--honey-deep)] sm:inline-flex"
          >
            Start your project
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="mx-auto flex max-w-[1200px] flex-col px-5 pb-6 pt-2 sm:px-8">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-ink/10 py-4 font-display text-lg font-semibold text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-5">
                <a
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="press flex justify-center rounded-full border-2 border-ink bg-honey px-6 py-3.5 font-semibold text-ink"
                >
                  Start your project
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
