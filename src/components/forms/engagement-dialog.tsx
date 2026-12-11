"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import { LeadForm } from "@/components/forms/lead-form";
import { ENGAGEMENT_HREF } from "@/lib/engagement";

function isEngagementLink(a: HTMLAnchorElement) {
  const url = new URL(a.href, window.location.href);
  const target = new URL(ENGAGEMENT_HREF, window.location.href);
  return url.origin === target.origin && url.pathname === target.pathname && url.hash === target.hash;
}

/**
 * The consulting inquiry form in a modal dialog with an overlay. Links to ENGAGEMENT_HREF open it
 * (anywhere but the contact page, which shows the form inline). `data-service` on a link
 * pre-selects the service of interest.
 */
export function EngagementDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const serviceRef = useRef<string | undefined>(undefined);
  const [service, setService] = useState<string | undefined>();
  // Remount the form on each open after a successful send, or when the pre-selected service changes.
  const [formKey, setFormKey] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || !isEngagementLink(a)) return;
      if (window.location.pathname === new URL(ENGAGEMENT_HREF, window.location.href).pathname) return;
      e.preventDefault();
      opener.current = a;
      const next = a.dataset.service;
      if (next !== serviceRef.current) {
        serviceRef.current = next;
        setService(next);
        setFormKey((k) => k + 1);
      }
      setMounted(true);
      ref.current?.showModal();
    }
    // Capture phase, so this runs before Next.js <Link> starts a navigation.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  function close() {
    ref.current?.close();
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="engagement-title"
      className="engagement-dialog m-auto w-[calc(100%-2rem)] max-w-3xl rounded-[var(--radius-card)] bg-white p-0 text-charcoal shadow-[0_30px_80px_rgb(26_10_12/0.45)] [--focus-ring:var(--color-ruby)]"
      onClose={() => {
        // Start a fresh form next time if this one was sent.
        if (ref.current?.querySelector("[data-form-success]")) setFormKey((k) => k + 1);
        opener.current?.focus();
      }}
      onClick={(e) => {
        // A click on the overlay (outside the panel) closes the dialog.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] text-ruby uppercase">Consulting</p>
            <h2 id="engagement-title" className="mt-2 font-display text-[2rem] leading-tight text-obsidian sm:text-[2.5rem]">
              Request engagement
            </h2>
            <p className="mt-2 max-w-xl text-steel">
              Tell us about your organisation and objectives. The right Rubion specialists will respond with next steps.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-mist hover:text-ruby"
          >
            <X size={22} aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="mt-8">
          {mounted ? (
            <LeadForm key={formKey} formId="consulting" defaultValues={service ? { serviceInterest: service } : undefined} />
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
