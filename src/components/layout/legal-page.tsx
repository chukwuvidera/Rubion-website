import { PageHero } from "./page-hero";
import { Section } from "@/components/ui/section";
import { PlaceholderBlock } from "@/components/ui/placeholder";
import { site } from "@/content/site";

/**
 * Shell for legal pages. Final wording must come from Rubion's legal adviser
 * (PRD §5.4, C3 NDPR); until then each section states what it will cover.
 */
export function LegalPage({
  title,
  path,
  intro,
  sections,
  lastUpdated,
  approved = false,
}: {
  title: string;
  path: string;
  intro: string;
  sections: { heading: string; body: React.ReactNode }[];
  lastUpdated?: string;
  approved?: boolean;
}) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} title={title} intro={intro} />
      <Section>
        <div className="max-w-3xl">
          {!approved ? (
            <PlaceholderBlock title="Awaiting legal review" className="mb-10">
              This page outlines what the final {title.toLowerCase()} will cover. The published wording must be
              written or approved by Rubion’s legal adviser before launch.
            </PlaceholderBlock>
          ) : null}
          <div className="prose-rubion">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body}
              </section>
            ))}
            <h2>Contact</h2>
            <p>
              Questions about this page can be sent to{" "}
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or {site.contact.phone}.
            </p>
            {lastUpdated ? <p className="text-caption text-steel">Last updated: {lastUpdated}</p> : null}
          </div>
        </div>
      </Section>
    </>
  );
}
