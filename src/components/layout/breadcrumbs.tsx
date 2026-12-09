import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  path: string;
}

/** Visible breadcrumbs + BreadcrumbList JSON-LD (PRD §8.2: all sub-pages). */
export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className={cn("flex flex-wrap items-center gap-1.5 text-caption", dark ? "text-pearl/80" : "text-steel")}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="inline-flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={cn("font-medium", dark ? "text-pearl" : "text-charcoal")}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="underline-offset-4 hover:underline">
                      {c.name}
                    </Link>
                    <CaretRight size={12} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </>
  );
}
