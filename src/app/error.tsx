"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-pearl">
      <div className="container-page py-24 sm:py-32">
        <h1 className="font-display text-h1 text-obsidian">Something went wrong</h1>
        <p className="mt-4 max-w-xl text-lead text-steel">
          Sorry — this page could not be loaded. Please try again. If the problem continues, email info@rubion.ng.
        </p>
        <Button className="mt-8" onClick={reset}>
          Try again
        </Button>
      </div>
    </section>
  );
}
