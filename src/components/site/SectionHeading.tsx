import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  tone = "ink",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "ink" | "light";
  className?: string;
}) {
  return (
    <Reveal
      className={cn("max-w-[44rem]", align === "center" && "mx-auto text-center", className)}
    >
      <h2
        className={cn(
          "font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-[38rem] text-lg leading-relaxed",
            align === "center" && "mx-auto",
            tone === "light" ? "text-white/75" : "text-ink/70",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
