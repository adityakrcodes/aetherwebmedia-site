import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Mark } from "@/components/brand/Mark";
import { Availability } from "@/components/ui/Button";

export default function Footer() {
  return (
    <footer className="container-x relative isolate pb-10 pt-24 text-sm md:pt-32">
      {/* the sunrise sets behind the footer */}
      <div aria-hidden className="wash absolute inset-x-0 bottom-0 -z-10 h-64 opacity-70" />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Mark className="h-7" />
            <span className="display-wide text-xl leading-none tracking-[-0.04em]">{site.short.toLowerCase()}</span>
            <span className="t-label mt-1 text-ink-3">Web Media</span>
          </Link>
          <p className="mt-4 max-w-xs text-ink-2">
            Websites and software for growing businesses. Formerly {site.formerly}.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-ink underline-offset-4 hover:underline">
            {site.email}
          </a>
          <Availability className="mt-8" />
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <p className="t-label text-ink-3">Services</p>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-ink-2 transition-colors hover:text-ink">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Studio" className="md:col-span-2">
          <p className="t-label text-ink-3">Studio</p>
          <ul className="mt-4 space-y-2.5">
            {nav
              .filter((n) => n.label !== "Services")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-ink-2 transition-colors hover:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/#fit" className="text-ink-2 transition-colors hover:text-ink">
                Who it's for
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Social" className="md:col-span-3">
          <p className="t-label text-ink-3">Follow</p>
          <ul className="mt-4 space-y-2.5">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-ink-2 transition-colors hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-ink-3 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href="/privacy-policy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/payment-policy" className="transition-colors hover:text-ink">
              Payment Policy
            </Link>
          </li>
          <li>
            <Link href="/refund-policy" className="transition-colors hover:text-ink">
              Refund Policy
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
