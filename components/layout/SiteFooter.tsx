import Link from "next/link";
import { SummitLogo } from "@/components/brand/SummitLogo";
import { Container } from "@/components/ui/Container";
import { site, socialLinks } from "@/content/site";
import { sponsorPitch } from "@/content/sponsorship";
import { formatEditionDates, formatLocation, getCurrentEdition, getOrgGroups } from "@/lib/content";

/** Footer. Lists only organizations marked `footer` in the edition; everyone is on /get-involved. */
export function SiteFooter() {
  const edition = getCurrentEdition();
  const groups = getOrgGroups(edition, { footerOnly: true });
  const linkClass = "text-[0.95rem] text-bone/75 transition-colors hover:text-bone";

  return (
    <footer className="bg-ink text-bone">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <SummitLogo />
          <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed text-bone/70">
            A student-led summit connecting Florida’s national-security ecosystem with leaders from across the country.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:col-span-3">
          {groups.map((group) => (
            <div key={group.roleLabel}>
              <p className="type-label text-bone/60">{group.roleLabel}</p>
              <ul className="mt-3 space-y-1.5">
                {group.organizations.map((org) => (
                  <li key={org.id} className="text-[0.95rem] text-bone/85">
                    {org.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/get-involved#involved" className={linkClass}>
            See who’s involved <span aria-hidden="true">→</span>
          </Link>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="type-label text-bone/60">Explore</p>
          <ul className="mt-3 space-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="type-label text-bone/60">Contact</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`mailto:${site.contact.email}`} className={linkClass}>
                {site.contact.email}
              </a>
            </li>
            {socialLinks.map((link) => (
              <li key={link.platform}>
                <a href={link.href} className={linkClass} rel="noopener noreferrer" target="_blank">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.mailingList.href} className={linkClass}>
                {site.ctas.primary.label}
              </a>
            </li>
            <li>
              <a href={sponsorPitch.prospectus} download className={linkClass}>
                Sponsorship prospectus
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-bone/10">
        <Container className="flex flex-col gap-3 py-6 text-bone/60 md:flex-row md:items-center md:justify-between">
          <p className="type-label">
            {edition.label} · {formatLocation(edition)} · {formatEditionDates(edition)}
          </p>
        </Container>
      </div>
    </footer>
  );
}
