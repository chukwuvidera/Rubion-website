import { cn } from "@/lib/utils";

export function PlaceholderBlock({
  title,
  children,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border-2 border-dashed border-steel/40 bg-white/70 p-6 text-steel",
        className,
      )}
    >
      <p className="font-semibold text-charcoal">{title}</p>
      {children ? <div className="mt-2 text-caption">{children}</div> : null}
    </div>
  );
}

/** Image placeholder with the intended aspect ratio (Build Prompt §8). */
export function ImagePlaceholder({
  label,
  ratio = "16/9",
  className,
  tone = "light",
}: {
  label: string;
  ratio?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      style={{ aspectRatio: ratio }}
      className={cn(
        "flex w-full items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed p-6 text-center text-caption",
        tone === "light" ? "border-steel/35 bg-mist text-steel" : "border-pearl/35 bg-white/5 text-pearl/85",
        className,
      )}
    >
      <span>
        <span className="block font-mono text-[0.75rem] tracking-wide uppercase">Image placeholder</span>
        <span className="mt-1 block">{label}</span>
      </span>
    </div>
  );
}
