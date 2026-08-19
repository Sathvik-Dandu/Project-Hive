import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CONTACT } from "@/lib/site-data";

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      const result = await response.json().catch(() => null);
      
      if (response.ok && result?.success) {
        toast.success(result.message || "Thank you! Your project inquiry has been submitted successfully. Our team will get back to you soon.");
        form.reset();
      } else {
        if (result?.error) {
          console.error("Server API Error details:", result.error);
        } else {
          console.error("Server API Error:", result || response.statusText);
        }
        toast.error(result?.message || "Something went wrong while submitting your inquiry. Please try again.");
      }
    } catch (error) {
      console.error("Network/Fetch error:", error);
      toast.error("Something went wrong while submitting your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const info = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: "Location", value: CONTACT.location },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Tell us about your project"
        subtitle="Share your requirements and get a clear quote and timeline — no obligation."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal direction="left" className="card-premium p-8">
          <h3 className="text-xl font-bold">Contact Information</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Get in touch with us for project details, guidance and pricing.
          </p>
          <ul className="mt-8 space-y-6">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex min-w-0 gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                    {label}
                  </span>
                  {href ? (
                    <a href={href} className="block break-words text-sm font-medium hover:text-primary">
                      {value}
                    </a>
                  ) : (
                    <span className="block break-words text-sm font-medium">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal direction="right" className="card-premium p-8">
          <form className="grid gap-5 sm:grid-cols-2" onSubmit={onSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="name">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input id="name" name="name" required placeholder="Your full name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="collegeName">College Name</Label>
              <Input id="collegeName" name="collegeName" placeholder="Your college name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <Input id="phone" name="phone" type="tel" required placeholder="+91 9876543210" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@email.com" />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="projectName">
                Project Name <span className="text-destructive">*</span>
              </Label>
              <Input id="projectName" name="projectName" required placeholder="e.g. Smart Campus Portal" />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="description">
                Description / Abstract <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                name="description"
                rows={5}
                required
                placeholder="Provide a brief description or abstract of your project, university guidelines, and key requirements..."
              />
            </div>
            <Button
              type="submit"
              variant="hero"
              size="xl"
              disabled={submitting}
              className="rounded-full sm:col-span-2"
            >
              {submitting ? "Sending..." : "Submit Request"} <Send />
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}