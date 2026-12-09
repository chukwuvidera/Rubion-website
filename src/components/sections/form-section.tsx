import { Phone, Envelope } from "@phosphor-icons/react/dist/ssr";
import { LeadForm } from "@/components/forms/lead-form";
import type { FormId } from "@/forms/definitions";
import { site } from "@/content/site";
import { SplitWords } from "@/components/motion/text";

/** Inquiry block: heading + supporting copy on the left, form card on the right. */
export function FormSection({
  id,
  title,
  intro,
  formId,
  formProps,
  tone = "mist",
}: {
  id: string;
  title: string;
  intro: React.ReactNode;
  formId: FormId;
  formProps?: Omit<React.ComponentProps<typeof LeadForm>, "formId">;
  tone?: "mist" | "pearl";
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tone === "mist" ? "bg-mist py-16 sm:py-20" : "bg-pearl py-16 sm:py-20"}>
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id={`${id}-title`} className="font-display text-h2 text-obsidian sm:text-[2.25rem] sm:leading-[1.15]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <div data-reveal className="mt-4 text-steel">
            {intro}
          </div>
          <div data-reveal className="mt-8 space-y-3 text-caption">
            <p className="font-semibold text-charcoal">Prefer to talk directly?</p>
            <a href={site.contact.phoneHref} className="group flex w-fit items-center gap-2 text-charcoal hover:text-ruby">
              <Phone size={18} aria-hidden="true" className="text-ruby" /> {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="group flex w-fit items-center gap-2 text-charcoal hover:text-ruby">
              <Envelope size={18} aria-hidden="true" className="text-ruby" /> {site.contact.email}
            </a>
          </div>
        </div>
        <div data-reveal="scale" className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card-hover)] sm:p-10 lg:col-span-8">
          <LeadForm formId={formId} {...formProps} />
        </div>
      </div>
    </section>
  );
}
