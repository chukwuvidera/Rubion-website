import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-pearl">
      <div className="container-page py-24 sm:py-32">
        <p className="font-mono text-caption font-medium text-ruby">404</p>
        <h1 className="mt-3 font-display text-h1 text-obsidian">We can’t find that page</h1>
        <p className="mt-4 max-w-xl text-lead text-steel">
          The page may have moved, or the address may be mistyped. These links may help.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/solutions" variant="secondary">
            Explore Solutions
          </ButtonLink>
        </div>
        <p className="mt-8 text-steel">
          Or{" "}
          <Link href="/contact" className="font-semibold text-ruby underline">
            contact us
          </Link>{" "}
          and we will point you in the right direction.
        </p>
      </div>
    </section>
  );
}
