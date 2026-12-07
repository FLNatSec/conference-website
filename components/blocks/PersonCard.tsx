import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Person } from "@/lib/types";

/**
 * A person on /team: square photo and name, linked to their LinkedIn profile.
 * With a mouse or keyboard, a panel slides over the photo with their role.
 * Touch screens have no hover, so the role sits under the name there instead.
 */
export function PersonCard({ person, sizes, tone = "paper" }: { person: Person; sizes: string; tone?: "ink" | "paper" }) {
  const { name, title, headshot, linkedin } = person;
  const initials = name
    .replace(/^Dr\.\s+/, "")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  const card = (
    <>
      <span className="relative block aspect-square overflow-hidden bg-paper-2">
        {headshot ? (
          <Image src={headshot} alt="" fill sizes={sizes} className="object-cover" />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-display text-display-m font-medium text-steel-500"
          >
            {initials}
          </span>
        )}
        <span
          className={cn(
            "absolute inset-0 flex translate-y-[102%] flex-col justify-end gap-3 p-4 text-bone ease-(--ease-precise) group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-safe:transition-transform motion-safe:duration-300 [@media(hover:none)]:hidden",
            // Blue on navy sections, where a navy panel would disappear into the background.
            tone === "ink" ? "bg-highlight-700/95" : "bg-ink/92",
          )}
        >
          {title && <span className="font-display text-[1.02rem] leading-snug font-medium">{title}</span>}
          {linkedin && (
            <span aria-hidden="true" className="text-sm text-highlight-300">
              LinkedIn ↗
            </span>
          )}
        </span>
      </span>
      <span className="mt-4 flex items-start justify-between gap-3">
        <span className="font-display text-[1.1rem] leading-snug font-medium">{name}</span>
        {linkedin && (
          <LinkedInIcon
            className={tone === "ink" ? "text-bone/60 group-hover:text-highlight-300" : "text-steel-500 group-hover:text-highlight-700"}
          />
        )}
      </span>
      {title && (
        <span
          className={cn(
            "mt-1 hidden text-sm leading-snug [@media(hover:none)]:block",
            tone === "ink" ? "text-bone/75" : "text-graphite/75",
          )}
        >
          {title}
        </span>
      )}
    </>
  );

  return (
    <li>
      {linkedin ? (
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="group block">
          {card}
          <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
        </a>
      ) : (
        <div className="group">{card}</div>
      )}
    </li>
  );
}

function LinkedInIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={cn("mt-1 size-4 shrink-0 transition-colors", className)}
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d="M2 1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Zm1.2 5.3v6.4h2V6.3h-2Zm1-3.1a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm2.3 3.1v6.4h2V9.4c0-.9.3-1.5 1.1-1.5s1.1.6 1.1 1.5v3.3h2V9c0-1.9-.9-2.8-2.4-2.8-.9 0-1.5.4-1.8.9v-.8h-2Z" />
    </svg>
  );
}
