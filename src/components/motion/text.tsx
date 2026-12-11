import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Splits text into words wrapped for the word-by-word reveal.
 * `mode="load"` animates on page load (above the fold, CSS only);
 * `mode="reveal"` animates when scrolled into view.
 * Wrap a phrase in <Accent> to set it in Rich Crimson (Figma accent words).
 * Rendered on the server, so there is no hydration mismatch and no layout shift.
 */
export function SplitWords({
  children,
  mode = "reveal",
  baseDelay = 0,
  className,
}: {
  children: React.ReactNode;
  mode?: "load" | "reveal";
  baseDelay?: number;
  className?: string;
}) {
  let index = 0;
  const split = (node: React.ReactNode, key: string): React.ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part, i) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return " ";
        const style = { "--i": index++ } as React.CSSProperties;
        return (
          <span key={`${key}-${i}`} className="sw-word">
            <span style={style}>{part}</span>
          </span>
        );
      });
    }
    if (Array.isArray(node)) return node.map((n, i) => <Fragment key={`${key}-${i}`}>{split(n, `${key}-${i}`)}</Fragment>);
    if (node && typeof node === "object" && "props" in node) {
      const el = node as React.ReactElement<{ children?: React.ReactNode; className?: string }>;
      if (el.type === Fragment) return <Fragment key={key}>{split(el.props.children, `${key}-f`)}</Fragment>;
      if (el.type === Accent) return <Accent key={key}>{split(el.props.children, `${key}-a`)}</Accent>;
      if (el.type === AccentDark) return <AccentDark key={key}>{split(el.props.children, `${key}-a`)}</AccentDark>;
      if (el.type === "br") return el;
    }
    return node;
  };
  return (
    <span
      className={cn(mode === "load" ? "split-load" : "split-reveal", className)}
      style={baseDelay ? ({ "--base": `${baseDelay}ms` } as React.CSSProperties) : undefined}
    >
      {split(children, "w")}
    </span>
  );
}

/** Rich Crimson emphasis inside a display headline, upright as in the Figma file (7.8:1 on Pearl). */
export function Accent({ children }: { children: React.ReactNode }) {
  return <em className="font-display text-rich-crimson not-italic">{children}</em>;
}

/** Same as <Accent> for dark surfaces (Polished Ruby is not used on Obsidian). */
export function AccentDark({ children }: { children: React.ReactNode }) {
  return <em className="font-display text-rose-facet not-italic">{children}</em>;
}

/** Statement whose words brighten one by one as it scrolls through the viewport. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <p data-scrub className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="scrub-w">{w}</span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </p>
  );
}

/** Infinite horizontal marquee. The duplicate track is hidden from assistive technology. */
export function Marquee({
  items,
  className,
  itemClassName,
  separator,
  speed = 38,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: React.ReactNode;
  speed?: number;
}) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={cn("flex items-center gap-12 whitespace-nowrap", itemClassName)}>
          {item}
          {separator}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee", className)} style={{ "--speed": `${speed}s` } as React.CSSProperties}>
      {track(false)}
      {track(true)}
    </div>
  );
}
