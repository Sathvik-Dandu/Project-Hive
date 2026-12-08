import { useState, type FormEvent } from "react";
import { Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/site/Reveal";
import { CONTACT } from "@/lib/site-data";

const field =
  "h-12 rounded-xl border-2 border-ink/15 bg-daylight px-4 text-base text-ink shadow-none placeholder:text-ink/40 focus-visible:border-ink focus-visible:ring-0";

const NEXT = [
  "We reply within a few hours, usually on the same day.",
  "You get a clear scope, timeline and quote.",
  "Say yes, and we start building.",
];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        toast.success("Request sent. We\u2019ll get back to you within a few hours.");
        form.reset();
      } else {
        console.error("Contact API Error:", result || response.statusText);
        toast.error(
          result?.message || `Your request didn\u2019t send. Try again, or email ${CONTACT.email}.`,
        );
      }
    } catch (error) {
      console.error("Network/Fetch error:", error);
      toast.error(`Your request didn\u2019t send. Check your connection, or email ${CONTACT.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-honey py-24 lg:py-32">
      <div className="hex-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1] tracking-[-0.04em] text-ink">
            Tell us about your project
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink/80">
            A rough idea is enough to start. Share what you have and we&apos;ll take it from there.
            There&apos;s no obligation.
          </p>

          <ol className="mt-10 space-y-4">
            {NEXT.map((line, i) => (
              <li key={line} className="flex items-start gap-4 text-base text-ink">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-sm font-bold">
                  {i + 1}
                </span>
                <span className="pt-1">{line}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-10 space-y-3 border-t-2 border-ink/20 pt-8 text-base text-ink">
            <li className="flex min-w-0 items-center gap-3">
              <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all font-semibold underline decoration-ink/30 decoration-2 underline-offset-4 hover:decoration-ink"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex min-w-0 items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{CONTACT.location}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7">
          <form
            className="grid gap-5 rounded-[var(--radius-2xl)] border-2 border-ink bg-white p-6 [box-shadow:10px_10px_0_0_var(--ink)] sm:grid-cols-2 sm:p-9"
            onSubmit={onSubmit}
          >
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-ink">
                Full name <span className="text-ink/50">(required)</span>
              </Label>
              <Input id="name" name="name" required autoComplete="name" placeholder="Your full name" className={field} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="collegeName" className="text-ink">College</Label>
              <Input id="collegeName" name="collegeName" autoComplete="organization" placeholder="Your college name" className={field} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone" className="text-ink">
                Phone <span className="text-ink/50">(required)</span>
              </Label>
              <Input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" className={field} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-ink">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@email.com" className={field} />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="projectName" className="text-ink">
                Project name <span className="text-ink/50">(required)</span>
              </Label>
              <Input id="projectName" name="projectName" required placeholder="e.g. Smart Campus Portal" className={field} />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="description" className="text-ink">
                What should it do? <span className="text-ink/50">(required)</span>
              </Label>
              <Textarea
                id="description"
                name="description"
                rows={5}
                required
                placeholder="A short description or abstract, plus any university guidelines or deadlines."
                className={field + " h-auto min-h-36 py-3"}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="press mt-2 flex h-14 items-center justify-center rounded-full border-2 border-ink bg-honey text-base font-semibold text-ink disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
            >
              {submitting ? "Sending your request\u2026" : "Send my request"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
