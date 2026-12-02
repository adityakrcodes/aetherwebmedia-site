import Link from "next/link";
import { Stage } from "@/components/site/Stage";
import { GhostLink } from "@/components/ui/Button";
import { Accent } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Stage className="min-h-[calc(100dvh-1rem)]">
      <div className="container-x flex min-h-[calc(100dvh-1rem)] flex-col items-center justify-center text-center">
        <p className="display-wide text-accent text-7xl font-light">404</p>
        <h1 className="t-h1 mt-4">
          This page <Accent>burned out.</Accent>
        </h1>
        <p className="mt-6 max-w-sm text-ember-2">The link may be old, or the page moved. Everything else is still lit.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-medium text-white">
            Back to home
          </Link>
          <GhostLink href="/services" tone="ember">
            Explore services
          </GhostLink>
        </div>
      </div>
    </Stage>
  );
}
