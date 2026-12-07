import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The full summit emblem (organizer-provided, public/brand/summit-logo.png), for navy surfaces.
 * Keep it small: it appears only in the footer (organizer preference).
 */
export function SummitLogo({ className = "w-40" }: { className?: string }) {
  return (
    <Image
      src="/brand/summit-logo.png"
      alt={`${site.name} logo`}
      width={1100}
      height={860}
      sizes="160px"
      className={cn("h-auto max-w-full shrink-0", className)}
    />
  );
}
