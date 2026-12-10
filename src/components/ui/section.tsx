import { cn } from "@/lib/utils";
import { SplitWords } from "@/components/motion/text";

type Tone = "pearl" | "mist" | "white" | "obsidian" | "deep-ruby";

const toneClass: Record<Tone, string> = {
  pearl: "bg-pearl",
  mist: "bg-mist",
  white: "bg-white",
  obsidian: "bg-obsidian surface-dark",
  "deep-ruby": "bg-deep-ruby surface-dark",
};

export function Section({
  tone = "pearl",
  className,
  innerClassName,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { tone?: Tone; innerClassName?: string }) {
  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", toneClass[tone], className)} {...props}>
      <div className={cn("container-page", innerClassName)}>{children}</div>
    </section>
  );
}

/** Optional overline, H2 and short supporting copy (Build Prompt §7). */
export function SectionHeading({
  overline,
  title,
  intro,
  id,
  align = "left",
  dark = false,
  className,
  size = "md",
  as: As = "h2",
}: {
  overline?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  /** "lg" is the larger display heading used on the Figma-style service and About pages. */
  size?: "md" | "lg";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {overline ? (
        <p
          data-reveal="fade"
          className={cn(
            "mb-3 inline-flex items-center gap-3 text-overline font-semibold tracking-[0.12em] uppercase",
            dark ? "text-champagne" : "text-ruby",
          )}
        >
          <span aria-hidden="true" className={cn("h-px w-8", dark ? "bg-champagne/70" : "bg-ruby/70")} />
          {overline}
        </p>
      ) : null}
      <As
        id={id}
        className={cn(
          "font-display",
          As === "h1" ? "text-h1" : size === "lg" ? "text-[2.25rem] leading-[1.08] sm:text-[2.875rem]" : "text-h2",
          dark ? "text-pearl" : "text-obsidian",
        )}
      >
        <SplitWords>{title}</SplitWords>
      </As>
      {intro ? (
        <div data-reveal className={cn("mt-4 text-lead", dark ? "text-pearl/85" : "text-steel")} style={{ "--d": 2 } as React.CSSProperties}>
          {intro}
        </div>
      ) : null}
    </div>
  );
}
