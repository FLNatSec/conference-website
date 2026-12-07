import type { Organization } from "@/lib/types";

/**
 * Permanent organization records. Roles ("Organized by", "Hosted by", …) are
 * assigned per edition in content/editions/<year>.ts — never here.
 *
 * Logos: add an SVG (preferred) to public/orgs/<id>.svg, then set `logo`.
 */
export const organizations = [
  {
    id: "uf-national-security-club",
    name: "University of Florida National Security Club",
    shortName: "UF National Security Club",
    kind: "student-org",
  },
  {
    id: "engineering-innovation-institute",
    name: "UF Engineering Innovation Institute",
    shortName: "EII",
    kind: "university-unit",
  },
  {
    id: "uf-ieee",
    name: "UF IEEE",
    kind: "student-org",
  },
  { id: "uf-research", name: "UF Research", kind: "university-unit" },
  { id: "uf-engineering", name: "UF Herbert Wertheim College of Engineering", kind: "university-unit" },
  { id: "fins", name: "Florida Institute for National Security", shortName: "FINS", kind: "university-unit" },
  { id: "uf-arns", name: "UF Applied Research for National Security", shortName: "ARNS", kind: "university-unit" },
  { id: "uf-government-relations", name: "UF Government Relations", kind: "university-unit" },
  { id: "ieee-university-partner-program", name: "IEEE University Partner Program", kind: "nonprofit" },
  { id: "nspe", name: "National Society of Professional Engineers", shortName: "NSPE", kind: "nonprofit" },
  { id: "common-mission-project", name: "Common Mission Project", shortName: "CMP", kind: "nonprofit" },
  { id: "ucf", name: "University of Central Florida", shortName: "UCF", kind: "university" },
  { id: "fsu", name: "Florida State University", shortName: "FSU", kind: "university" },
  { id: "fiu", name: "Florida International University", shortName: "FIU", kind: "university" },
  { id: "usf", name: "University of South Florida", shortName: "USF", kind: "university" },
  { id: "uc-berkeley", name: "UC Berkeley", kind: "university" },
  { id: "georgetown", name: "Georgetown University", kind: "university" },
  { id: "purdue", name: "Purdue University", kind: "university" },
] as const satisfies readonly Organization[];

export type OrganizationId = (typeof organizations)[number]["id"];
