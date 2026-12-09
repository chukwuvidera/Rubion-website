import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Buttons (Build Prompt §7 + accessibility fixes, SOURCE_OF_TRUTH §4.4).
 * - primary: Polished Ruby fill, white text (5.84:1). Only on white/Pearl backgrounds (Brand Guideline p3).
 *   Hover darkens to Deep Ruby (12.29:1) — Rose Facet is not used behind white text (3.94:1 fails AA).
 * - secondary: 1.5px Polished Ruby outline + Polished Ruby text (5.61:1 on Pearl).
 * - ghost: text only, underline on hover.
 * - onDark / onDarkOutline: for Obsidian and Deep Ruby surfaces, where Polished Ruby is not allowed.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-sans text-button font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-ruby text-white hover:bg-deep-ruby active:bg-deep-ruby",
        secondary:
          "border-[1.5px] border-ruby bg-transparent text-ruby hover:bg-ruby hover:text-white active:bg-deep-ruby",
        ghost: "text-ruby underline-offset-4 hover:underline",
        onDark: "bg-pearl text-deep-ruby hover:bg-champagne active:bg-champagne",
        onDarkOutline: "border-[1.5px] border-pearl text-pearl hover:bg-pearl hover:text-deep-ruby",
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

export function ButtonLink({
  className,
  variant,
  size,
  href,
  children,
  ...props
}: React.ComponentProps<typeof Link> & Variants) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </Link>
  );
}
