import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/CtaBand";
import { PageHero } from "@/components/blocks/PageHero";
import { PersonCard } from "@/components/blocks/PersonCard";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { teamGroups } from "@/content/people";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { getPeople } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description: `The students and advisors behind the ${site.name}.`,
};

export default function TeamPage() {
  const groups = teamGroups
    .map((g) => ({ ...g, members: getPeople(g.group) }))
    .filter((g) => g.members.length > 0);

  return (
    <>
      <PageHero
        label="Team"
        title="Meet the team"
        lede="The summit is organized by students at the University of Florida, with guidance from advisors across government, industry, and academia."
      />

      {groups.map(({ group, tone, title, lede, members }) => (
        <Section key={group} tone={tone === "ink" ? "ink-2" : "paper"} spacing="compact">
          <Container>
            <Reveal>
              <div
                className={cn(
                  "grid gap-10 border-t pt-8 lg:grid-cols-12 lg:gap-8",
                  tone === "ink" ? "border-bone/15" : "border-graphite/20",
                )}
              >
                <div className="lg:col-span-4">
                  <h2 className="font-display text-[1.9rem] leading-tight font-medium tracking-[-0.02em]">{title}</h2>
                  <p
                    className={cn(
                      "mt-4 max-w-[36ch] text-[1.02rem] leading-relaxed",
                      tone === "ink" ? "text-bone/75" : "text-graphite/80",
                    )}
                  >
                    {lede}
                  </p>
                </div>
                <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-6 lg:col-span-8">
                  {members.map((person) => (
                    <PersonCard
                      key={person.id}
                      person={person}
                      tone={tone}
                      sizes="(min-width: 768px) 220px, 50vw"
                    />
                  ))}
                </ul>
              </div>
            </Reveal>
          </Container>
        </Section>
      ))}

      <CtaBand />
    </>
  );
}
