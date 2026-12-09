import { GEM_VIEWBOX, gemFacets } from "./gem-facets";
import { cn } from "@/lib/utils";

const [vx, vy, vw, vh] = GEM_VIEWBOX.split(" ").map(Number);
const cx = vx + vw / 2;
const cy = vy + vh / 2;

/**
 * The Rubion gem, drawn facet by facet. With `assemble`, the facets fly in
 * from outside the gem and lock into place — a nod to the brand story of a
 * ruby "formed under pressure and refined into brilliance".
 * A light sweep crosses the gem every few seconds.
 */
export function GemMark({ assemble = false, shine = false, className }: { assemble?: boolean; shine?: boolean; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <svg viewBox={GEM_VIEWBOX} className="h-auto w-full overflow-visible" aria-hidden="true" focusable="false">
        {gemFacets.map((f, i) => {
          const dx = f.cx - cx;
          const dy = f.cy - cy;
          const len = Math.hypot(dx, dy) || 1;
          const dist = 70 + (i % 5) * 18;
          const style = assemble
            ? ({
                "--tx": `${((dx / len) * dist).toFixed(1)}px`,
                "--ty": `${((dy / len) * dist).toFixed(1)}px`,
                "--rot": `${(i % 2 ? 1 : -1) * (6 + (i % 4) * 3)}deg`,
                "--d": Math.round(Math.hypot(dx, dy) * 3 + (i % 3) * 40),
              } as React.CSSProperties)
            : undefined;
          return <polygon key={i} points={f.data} fill={f.fill} className={assemble ? "gem-facet" : undefined} style={style} />;
        })}
      </svg>
      {shine ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ mask: "url(/brand/rubion-gem.svg) center / contain no-repeat", WebkitMask: "url(/brand/rubion-gem.svg) center / contain no-repeat" }}
        >
          <div className="gem-shine absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgb(255_249_247/0.45),transparent)]" />
        </div>
      ) : null}
    </div>
  );
}
