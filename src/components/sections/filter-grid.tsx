"use client";

import { useId, useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export interface FilterDef {
  name: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface FilterItem {
  id: string;
  facets: Record<string, string | string[]>;
  /** Text matched by the search box. */
  text?: string;
  /** Server-rendered card. */
  card: React.ReactNode;
}

/**
 * Client-side filtering for listing pages (case studies, insights, training, careers).
 * Cards are rendered on the server and passed in, so this only decides which to show.
 * A hosted search service (Algolia/Meilisearch, PRD §6.2) can replace `search` later.
 */
export function FilterGrid({
  items,
  filters,
  search = false,
  noun,
  emptyMessage,
  columns = "md:grid-cols-2 lg:grid-cols-3",
}: {
  items: FilterItem[];
  filters: FilterDef[];
  search?: boolean;
  noun: [singular: string, plural: string];
  emptyMessage: React.ReactNode;
  columns?: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      for (const [name, value] of Object.entries(values)) {
        if (!value) continue;
        const facet = item.facets[name];
        if (Array.isArray(facet) ? !facet.includes(value) : facet !== value) return false;
      }
      return !q || (item.text ?? "").toLowerCase().includes(q);
    });
  }, [items, values, query]);

  const active = query.trim() !== "" || Object.values(values).some(Boolean);
  const usefulFilters = filters.filter((f) => f.options.length > 1);

  if (!items.length) {
    return <div className="rounded-[var(--radius-card)] bg-white p-8 text-steel shadow-[var(--shadow-card)]">{emptyMessage}</div>;
  }

  return (
    <div>
      {usefulFilters.length || search ? (
        <form
          role="search"
          aria-label={`Filter ${noun[1]}`}
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)] md:flex-row md:flex-wrap md:items-end"
        >
          {search ? (
            <div className="min-w-0 flex-1 md:min-w-64">
              <label htmlFor={`${uid}-q`} className="mb-1.5 block text-caption font-semibold text-charcoal">
                Search
              </label>
              <div className="relative">
                <MagnifyingGlass
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-steel"
                />
                <input
                  id={`${uid}-q`}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="block w-full rounded-[var(--radius-button)] border border-steel/80 bg-white py-2.5 pr-3 pl-9 text-charcoal"
                />
              </div>
            </div>
          ) : null}
          {usefulFilters.map((f) => (
            <div key={f.name} className="md:w-56">
              <label htmlFor={`${uid}-${f.name}`} className="mb-1.5 block text-caption font-semibold text-charcoal">
                {f.label}
              </label>
              <select
                id={`${uid}-${f.name}`}
                value={values[f.name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                className="block w-full rounded-[var(--radius-button)] border border-steel/80 bg-white px-3 py-2.5 text-charcoal"
              >
                <option value="">All</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {active ? (
            <Button
              type="button"
              variant="ghost"
              size="inline"
              className="min-h-11"
              onClick={() => {
                setValues({});
                setQuery("");
              }}
            >
              Clear filters
            </Button>
          ) : null}
        </form>
      ) : null}

      <p role="status" className="mt-6 text-caption text-steel">
        Showing {shown.length} {shown.length === 1 ? noun[0] : noun[1]}
        {active ? ` of ${items.length}` : ""}
      </p>

      {shown.length ? (
        <ul className={`mt-4 grid gap-6 ${columns}`}>
          {shown.map((item) => (
            <li key={item.id}>{item.card}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-[var(--radius-card)] bg-white p-8 text-steel shadow-[var(--shadow-card)]">
          No {noun[1]} match these filters. Try clearing a filter.
        </p>
      )}
    </div>
  );
}
