"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { companyMenu, primaryNav, servicesMenu, solutionsMenu, type NavLink } from "@/content/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation with disclosure-pattern dropdowns (keyboard and screen-reader accessible). */
export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<null | "solutions" | "company">(null);
  const navRef = useRef<HTMLElement>(null);
  const baseId = useId();

  // Close on route change (state adjusted during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  // Close on outside click and Escape (returning focus to the trigger).
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = document.getElementById(`${baseId}-${open}-trigger`);
        setOpen(null);
        trigger?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, baseId]);

  const linkClass = (active: boolean) =>
    cn(
      "relative inline-flex min-h-11 items-center gap-1 px-1 text-body font-medium text-obsidian transition-colors hover:text-ruby",
      "after:absolute after:inset-x-1 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-ruby after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)]",
      active
        ? "text-ruby after:origin-left after:scale-x-100"
        : "after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100",
    );

  return (
    <nav ref={navRef} aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-6">
        {primaryNav.map((item) => {
          if ("href" in item) {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.label}>
                <Link href={item.href} className={linkClass(active)} aria-current={active ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          }
          const links = item.menu === "solutions" ? solutionsMenu : companyMenu;
          const expanded = open === item.menu;
          const active =
            item.menu === "solutions"
              ? pathname.startsWith("/solutions")
              : links.some((l) => isActive(pathname, l.href));
          const panelId = `${baseId}-${item.menu}-panel`;
          return (
            <li key={item.label} className="relative">
              <button
                type="button"
                id={`${baseId}-${item.menu}-trigger`}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.menu)}
                className={linkClass(active)}
              >
                {item.label}
                <CaretDown
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className={cn("transition-transform", expanded && "rotate-180")}
                />
              </button>
              <div
                id={panelId}
                hidden={!expanded}
                className={cn(
                  "menu-pop absolute top-full z-50 mt-3 rounded-[var(--radius-card)] bg-white p-3 text-charcoal shadow-[var(--shadow-card-hover)]",
                  item.menu === "solutions" ? "-left-6 w-[58rem] max-w-[calc(100vw-4rem)]" : "-right-4 w-80",
                )}
              >
                {item.menu === "solutions" ? (
                  <div className="grid grid-cols-[2fr_1fr] gap-3">
                    <MenuGroup heading="Service arms" links={solutionsMenu} pathname={pathname} columns={2} />
                    <MenuGroup heading="Services" links={servicesMenu} pathname={pathname} className="border-l border-mist pl-3" />
                  </div>
                ) : (
                  <ul className="grid gap-1">
                    {links.map((l) => (
                      <MenuLink key={l.href} link={l} active={isActive(pathname, l.href)} />
                    ))}
                  </ul>
                )}
                {item.menu === "solutions" ? (
                  <div className="mt-2 border-t border-mist px-3 pt-3">
                    <Link href="/solutions" className="text-caption font-semibold text-ruby hover:underline">
                      View all solutions
                    </Link>
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MenuGroup({
  heading,
  links,
  pathname,
  columns = 1,
  className,
}: {
  heading: string;
  links: NavLink[];
  pathname: string;
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="px-3 pt-1 pb-2 text-caption font-medium tracking-[0.04em] text-steel uppercase">{heading}</p>
      <ul className={cn("grid gap-1", columns === 2 && "grid-cols-2")}>
        {links.map((l) => (
          <MenuLink key={l.href} link={l} active={isActive(pathname, l.href)} />
        ))}
      </ul>
    </div>
  );
}

function MenuLink({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <li>
      <Link
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group block rounded-md px-3 py-2.5 transition-colors hover:bg-pearl",
          active && "bg-pearl",
        )}
      >
        <span className="block text-button font-semibold text-obsidian transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-ruby">
          {link.label}
        </span>
        {link.description ? (
          <span className="mt-0.5 block text-caption leading-snug text-steel">{link.description}</span>
        ) : null}
      </Link>
    </li>
  );
}

/** Mobile/tablet navigation: slide-in drawer built on Radix Dialog (focus trap, Escape, scroll lock). */
export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const groups: { heading: string; links: NavLink[] }[] = [
    { heading: "Solutions", links: [{ label: "All solutions", href: "/solutions" }, ...solutionsMenu] },
    { heading: "Services", links: servicesMenu },
    {
      heading: "Explore",
      links: primaryNav.filter((i): i is NavLink => "href" in i),
    },
    { heading: "Company", links: [...companyMenu, { label: "Contact", href: "/contact" }] },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-obsidian hover:bg-mist xl:hidden"
        >
          <List size={26} aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-fade fixed inset-0 z-50 bg-obsidian/60" />
        <Dialog.Content className="drawer-slide fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-pearl shadow-[var(--shadow-card-hover)] focus:outline-none">
          <div className="flex h-[var(--header-height)] items-center justify-between border-b border-champagne/60 bg-pearl px-4">
            <Dialog.Title className="text-button font-semibold text-obsidian">Menu</Dialog.Title>
            <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
            <Dialog.Close className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-obsidian hover:bg-mist">
              <X size={24} aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-6">
            {groups.map((g) => (
              <div key={g.heading} className="mb-6">
                <p className="mb-2 px-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">{g.heading}</p>
                <ul>
                  {g.links.map((l) => {
                    const active = isActive(pathname, l.href);
                    return (
                      <li key={`${g.heading}-${l.href}`}>
                        <Link
                          href={l.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-md px-3 text-body font-medium text-obsidian hover:bg-mist",
                            active && "bg-mist font-semibold",
                          )}
                        >
                          {l.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="border-t border-mist p-4">
            <Link href="/contact" className={cn(buttonVariants({ variant: "primary" }), "w-full")}>
              Contact us
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
