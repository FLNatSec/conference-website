import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/CtaBand";
import { OrgGroups } from "@/components/blocks/OrgGroups";
import { PageHero } from "@/components/blocks/PageHero";
import { PeopleList } from "@/components/blocks/PeopleList";
import { SectionHeader } from "@/components/blocks/SectionHeader";
import { SponsorSection } from "@/components/blocks/SponsorSection";
import { SponsorTiers } from "@/components/blocks/SponsorTiers";
import { hasSponsors, SponsorWall } from "@/components/blocks/SponsorWall";
import { WaysToGetInvolved } from "@/components/blocks/WaysToGetInvolved";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { features } from "@/content/features";
import { site } from "@/content/site";
import { sponsorship } from "@/content/sponsorship";
import { getPeople } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get Involved",
  description: `Speak, sponsor, partner, exhibit, or attend the ${site.name}. Contact the student organizing team at ${site.contact.email}.`,
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        label="Take part"
        title="Get involved"
        lede="The inaugural summit is taking shape, and we’d like to build it with you. Whether you want to speak, sponsor, exhibit, or connect us with others, there’s a role for you."
      >
        <ButtonLink href={`mailto:${site.contact.email}`} arrow>
          Email the summit team
        </ButtonLink>
      </PageHero>

      <SponsorSection />

      {features.sponsorTiers && (
        <Section tone="ink" id="sponsorship" className="scroll-mt-16">
          <Container>
            <Reveal>
              <SectionHeader label="Sponsorship" heading={sponsorship.heading} lede={sponsorship.lede} />
              <div className="mt-12 md:mt-16">
                <SponsorTiers />
              </div>
            </Reveal>
          </Container>
        </Section>
      )}

      <Section tone="paper">
        <Container>
          <Reveal>
            <SectionHeader tone="paper" label="Other ways to take part" heading="Find the path that fits." />
            <div className="mt-12 md:mt-16">
              <WaysToGetInvolved omitSponsor />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper" spacing="none" id="involved" className="scroll-mt-28 pb-24 md:pb-36">
        <Container>
          <Reveal>
            <SectionHeader
              tone="paper"
              label="Who’s involved"
              heading="Led by students, built to grow."
              lede="The summit is led by the University of Florida National Security Club, alongside partner organizations and student groups at universities across the country. Over time, the vision is a statewide conference that rotates among universities across Florida."
            />
            <div className="mt-12">
              <OrgGroups />
            </div>
            {hasSponsors() && (
              <div className="mt-12">
                <SponsorWall />
              </div>
            )}
            {features.advisors && getPeople("advisor").length > 0 && (
              <div className="mt-16">
                <p className="type-label mb-6 text-graphite/70">Advisors</p>
                <PeopleList group="advisor" />
              </div>
            )}
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
