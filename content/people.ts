import type { Person, PersonGroup } from "@/lib/types";

/**
 * People listed publicly on /team, in display order within each group.
 * Add someone only after they have agreed to be listed. Headshots: public/people/<id>.jpg
 * (square, 600 px or larger). Use only LinkedIn URLs the organizers have supplied.
 */
export const people: Person[] = [
  {
    id: "landon-amaba",
    name: "Landon Amaba",
    title: "Co-Chair, Speaker Outreach",
    group: "co-chair",
    headshot: "/people/landon-amaba.jpg",
    linkedin: "https://www.linkedin.com/in/landonamaba/",
  },
  {
    id: "paige-anderson",
    name: "Paige Anderson",
    title: "Co-Chair, Speaker Outreach",
    group: "co-chair",
    headshot: "/people/paige-anderson.jpg",
    linkedin: "https://www.linkedin.com/in/paigeanderson25/",
  },
  {
    id: "alex-findlay",
    name: "Alex Findlay",
    title: "Director of Outreach and Partnerships",
    group: "team",
    headshot: "/people/alex-findlay.jpg",
    linkedin: "https://www.linkedin.com/in/alexander-findlay-35616b261",
  },
  {
    id: "eli-ergas",
    name: "Eli Ergas",
    title: "Director of University and Student Relations",
    group: "team",
    headshot: "/people/eli-ergas.jpg",
    linkedin: "https://www.linkedin.com/in/eli-ergas",
  },
  {
    id: "carter-amaba",
    name: "Carter Amaba",
    title: "Director of Innovation Expo and Pitch Competition",
    group: "team",
    headshot: "/people/carter-amaba.jpg",
    linkedin: "https://www.linkedin.com/in/carter-amaba",
  },
  {
    id: "olivia-west",
    name: "Olivia West",
    title: "Director of Special Events",
    group: "team",
    headshot: "/people/olivia-west.jpg",
    linkedin: "https://www.linkedin.com/in/westolivia",
  },
  {
    id: "joseph-starr",
    name: "Joseph Starr",
    title: "Director of Logistics",
    group: "team",
    headshot: "/people/joseph-starr.jpg",
    linkedin: "https://www.linkedin.com/in/joseph-starr1/",
  },

  // Advisors: photo, name, and LinkedIn only. Order follows the 2027 Sponsorship Prospectus.
  {
    id: "bev-seay",
    name: "Bev Seay",
    group: "advisor",
    headshot: "/people/bev-seay.jpg",
    linkedin: "https://www.linkedin.com/in/beverlyseay",
  },
  {
    id: "marie-kane",
    name: "Dr. Marie Kane",
    group: "advisor",
    headshot: "/people/marie-kane.jpg",
    linkedin: "https://www.linkedin.com/in/mariekane",
  },
  {
    id: "randall-culpepper",
    name: "Randall Culpepper",
    group: "advisor",
    headshot: "/people/randall-culpepper.jpg",
    linkedin: "https://www.linkedin.com/in/randall-culpepper-251502229/",
  },
  {
    id: "erik-sander",
    name: "Erik Sander",
    group: "advisor",
    headshot: "/people/erik-sander.jpg",
    linkedin: "https://www.linkedin.com/in/erik-sander-8991a2",
  },
  {
    id: "damon-woodard",
    name: "Dr. Damon Woodard",
    group: "advisor",
    headshot: "/people/damon-woodard.jpg",
    linkedin: "https://www.linkedin.com/in/damon-l-woodard-7578b86",
  },
  {
    id: "heather-richman",
    name: "Heather Richman",
    group: "advisor",
    headshot: "/people/heather-richman.jpg",
    linkedin: "https://www.linkedin.com/in/heatherjrichman",
  },
  {
    id: "derek-oaks",
    name: "Derek Oaks",
    group: "advisor",
    headshot: "/people/derek-oaks.jpg",
    linkedin: "https://www.linkedin.com/in/colonelderekoaksexecutiveleadershipexpert",
  },
];

/**
 * The /team sections, in page order. A group with no people is left out.
 * `tone` is the background: navy ("ink") sets off the pale team headshots; "paper" is the light one.
 */
export const teamGroups: { group: PersonGroup; tone: "ink" | "paper"; title: string; lede: string }[] = [
  {
    group: "co-chair",
    tone: "ink",
    title: "Co-chairs",
    lede: "Leading the summit for the University of Florida National Security Club.",
  },
  {
    group: "team",
    tone: "ink",
    title: "Planning team",
    lede: "University of Florida students running partnerships, programming, events, and logistics.",
  },
  {
    group: "advisor",
    tone: "paper",
    title: "Advisors",
    lede: "Leaders who share their experience and help guide the summit.",
  },
];
