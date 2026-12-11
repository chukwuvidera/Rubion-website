import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Buttons (Build Prompt §7 + accessibility fixes, SOURCE_OF_TRUTH §4.4).
 * - primary: Polished Ruby fill, white text (5.84:1). Only on white/Pearl backgrounds (Brand Guideline p3).
 *   Hover darkens to Deep Ruby (12.29:1) — Rose Facet is not used behind white text (3.94:1 fails AA).
 * - secondary: Pearl fill, Champagne border, Obsidian text (Figma "Contact Us"); hover fills Champagne.
 * - ghost: text only, underline on hover.
 * - onDark / onDarkOutline: for Obsidian and Deep Ruby surfaces, where Polished Ruby is not allowed.
 * - crimson: Rich Crimson fill, white text (8.14:1). The Figma homepage uses it on photographs and
 *   cards, where Polished Ruby is not allowed.
 * - neutral: white with a hairline border (Figma case-study cards).
 */
export const buttonVariants = cva(
  "btn-fx inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-sans text-button font-semibold disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // The hover colour is a fill that slides up (.btn-fx in globals.css); --btn-fill sets it.
        primary:
          "bg-ruby text-white [--btn-fill:var(--color-deep-ruby)] hover:shadow-[0_14px_30px_-12px_rgb(196_30_58/0.6)]",
        secondary:
          "border border-champagne bg-pearl text-obsidian [--btn-fill:var(--color-champagne)] hover:border-rose-gold",
        ghost: "btn-ghost text-ruby [--btn-fill:transparent]",
        onDark: "bg-pearl text-deep-ruby [--btn-fill:var(--color-champagne)] hover:shadow-[0_14px_30px_-12px_rgb(0_0_0/0.6)]",
        crimson:
          "bg-rich-crimson text-white [--btn-fill:var(--color-deep-ruby)] hover:shadow-[0_14px_30px_-12px_rgb(108_13_25/0.6)]",
        neutral: "border border-charcoal/20 bg-white font-medium text-charcoal [--btn-fill:var(--color-mist)]",
        onDarkOutline:
          "border-[1.5px] border-pearl text-pearl [--btn-fill:var(--color-pearl)] hover:text-deep-ruby focus-visible:text-deep-ruby",
      },
      size: {
        md: "min-h-12 px-7 py-4",
        sm: "min-h-11 px-5 py-3",
        inline: "p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & Variants) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/** Link styled as a button. `arrow` adds an arrow that turns on hover. */
export function ButtonLink({
  className,
  variant,
  size,
  href,
  arrow = false,
  children,
  ...props
}: React.ComponentProps<typeof Link> & Variants & { arrow?: boolean }) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {variant === "ghost" ? <span>{children}</span> : children}
      {arrow ? <ArrowRight size={16} weight="bold" aria-hidden="true" data-arrow="" /> : null}
    </Link>
  );
}
