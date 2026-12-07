import type { Edition } from "@/lib/types";

export const edition2027 = {
  year: 2027,
  number: 1,
  label: "Inaugural Summit",
  stage: "awareness",
  startDate: "2027-03-25",
  endDate: "2027-03-26",
  datesTentative: false,
  timezone: "America/New_York",
  city: "Gainesville",
  state: "Florida",
  coordinates: [-82.3248, 29.6516],
  venue: { name: "J. Wayne Reitz Union", campus: "University of Florida" },
  admission: {
    label: "Free and open to all",
    detail: "The summit is free to attend and open to everyone.",
    // Add `registrationOpens: "YYYY-MM-DD"` to announce the date registration opens.
  },

  // Day-by-day outline from the planning overview and sponsorship tiers (Nov 2026).
  // Shown on /experience. No times, rooms, session titles, or speakers.
  format: [
    {
      date: "2027-03-25",
      span: "Afternoon and evening",
      elements: ["Career workshops", "University lab tours", "VIP dinner for speakers and sponsors"],
    },
    {
      date: "2027-03-26",
      span: "Full day",
      elements: [
        "Keynotes, panels, and fireside conversations",
        "Innovation Expo, all day",
        "Networking breakfast and lunch",
        "Pitch competition",
        "Evening reception and happy hour",
      ],
    },
  ],

  // Confirmed sponsors: { orgId, tierId }. Add the organization to content/organizations.ts first.
  sponsors: [],

  // "Save the date" invite (lib/calendar.ts): an all-day event across startDate–endDate,
  // with reminders the given months before the first day, at reminderTime (local).
  invite: { remindMonthsBefore: [2, 1], reminderTime: "09:00" },

  // roleLabel: null = public wording not yet confirmed; hidden from public surfaces.
  orgRoles: [
    // Add an organization only once it has agreed to be named. `footer` also lists it in the site footer.
    { orgId: "uf-national-security-club", roleLabel: "Organized by", footer: true },
    // "Already on board" in the 2027 Sponsorship Prospectus (Dec 2026).
    { orgId: "ieee-university-partner-program", roleLabel: "Partners" },
    { orgId: "nspe", roleLabel: "Partners" },
    { orgId: "common-mission-project", roleLabel: "Partners" },
    // Approved for listing by the organizers, Dec 6, 2026.
    { orgId: "engineering-innovation-institute", roleLabel: "University of Florida partners", footer: true },
    { orgId: "uf-engineering", roleLabel: "University of Florida partners" },
    { orgId: "uf-research", roleLabel: "University of Florida partners" },
    { orgId: "fins", roleLabel: "University of Florida partners" },
    { orgId: "uf-arns", roleLabel: "University of Florida partners" },
    { orgId: "uf-government-relations", roleLabel: "University of Florida partners" },
    { orgId: "uf-ieee", roleLabel: "University of Florida partners", footer: true },
    // Student groups at these universities take part; this is not an endorsement by the universities.
    { orgId: "ucf", roleLabel: "Florida National Security Student Coalition" },
    { orgId: "fsu", roleLabel: "Florida National Security Student Coalition" },
    { orgId: "fiu", roleLabel: "Florida National Security Student Coalition" },
    { orgId: "usf", roleLabel: "Florida National Security Student Coalition" },
    { orgId: "uc-berkeley", roleLabel: "Common Mission Project student network" },
    { orgId: "georgetown", roleLabel: "Common Mission Project student network" },
    { orgId: "purdue", roleLabel: "Common Mission Project student network" },
  ],
} satisfies Edition;
