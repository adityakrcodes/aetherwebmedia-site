import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Mark } from "@/components/brand/Mark";
import { StartProject } from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import { services } from "@/lib/services";

export default function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 glass rounded-full pl-4 pr-1.5 sm:pl-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <Mark className="h-6" />
          <span className="display-wide text-[1.1rem] leading-none tracking-[-0.04em]">{site.short.toLowerCase()}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group/nav rounded-full px-3.5 py-2 font-wide text-[0.68rem] uppercase tracking-[0.2em] text-ink-2 transition-colors duration-200 hover:text-ink"
                >
                  <span aria-hidden className="mr-1.5 text-ink-3 transition-colors group-hover/nav:text-accent">
                    /
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          {/* Phones get a compact one without the disc: the header is the only CTA in view for most of the page. */}
          <StartProject className="h-11 px-4 text-[0.6rem] tracking-[0.06em] max-[22rem]:hidden sm:hidden [&_.cta-disc]:hidden" />
          <StartProject className="hidden h-11 text-sm sm:inline-flex" />
          <MobileMenu
            nav={nav.map(({ label, href }) => ({ label, href }))}
            services={services.map(({ slug, name }) => ({ href: `/services/${slug}`, label: name }))}
          />
        </div>
      </div>
    </header>
  );
}
