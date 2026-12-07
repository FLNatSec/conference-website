import { PillarGrid } from "@/components/blocks/PillarGrid";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClasses, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { inquiryHref } from "@/content/site";
import { sponsorPitch } from "@/content/sponsorship";
import { formatLongDate } from "@/lib/content";

/** Why sponsor, the prospectus download, and an email link. Anchor: #sponsor (`sponsorHref`). */
export function SponsorSection() {
  const { heading, lede, reasons, range, commitBy, prospectus } = sponsorPitch;
  return (
    <Section tone="ink-2" id="sponsor" className="scroll-mt-16">
      <Container>
        <Reveal>
          <SectionHeader label="Sponsorship" heading={heading} lede={lede} />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={prospectus} download className={buttonClasses()}>
              Download the prospectus
              <DownloadIcon />
            </a>
            <ButtonLink href={inquiryHref("Sponsorship inquiry")} variant="secondary">
              Email us to sponsor
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-relaxed text-bone/75">
            Sponsorships range from {range}, with commitments due by {formatLongDate(commitBy)}. We’re glad to work with
            each sponsor on benefits and timing.
          </p>
          <div className="mt-12 md:mt-16">
            <PillarGrid pillars={reasons} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 2v8M4.5 7L8 10.5 11.5 7M2.5 13.5h11" strokeLinecap="square" />
    </svg>
  );
}
