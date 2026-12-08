# Asset & data sources

Every externally sourced asset or dataset used by the site is recorded here: what it is, where it came from, its license, and what we did to it. **Don't add an external asset unless its usage rights are clear.** Prefer public-domain U.S. government material, properly licensed assets, or assets the organizers provide.

| Asset | Used in | Source | License | Retrieved | Modifications |
|---|---|---|---|---|---|
| Florida state boundary and coastline; Alabama, Georgia, Mississippi, and South Carolina context | `content/florida/geometry.ts` (all maps) | U.S. Census Bureau, Cartographic Boundary Files, `cb_2024_us_state_500k` — https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_500k.zip | U.S. Government work, public domain | 2026-10-05 | Filtered, simplified (mapshaper, 450 m interval for Florida, 900 m for context), small islands under 1.5 km² removed, projected to Florida Albers (EPSG:3086 parameters, spherical) |
| Cuba and The Bahamas context | `content/florida/geometry.ts` | Natural Earth 1:10m Cultural, Admin-0 Countries — https://www.naturalearthdata.com/ | Public domain | 2026-10-05 | Filtered, clipped to the map frame, simplified (1,500 m interval), small islands under 20 km² removed, projected |
| Waterlines (coastal contour lines) | Florida map | Derived from the Census coastline above (mapshaper buffers, clipped to water) | n/a | n/a | Precomputed in the geometry script |
| Artemis I launch footage (hero loop, opening shots, and posters) | `public/media/hero/*` | NASA Image and Video Library, *Artemis I Launch Imagery* (KSC-20221116-MH-WEL01-0001), NASA/Walter Lindblom, Kennedy Space Center — https://images.nasa.gov/details/KSC-20221116-MH-WEL01-0001-Artemis_I_Launch_Imagery-3319254 | NASA media, generally not subject to U.S. copyright. Credit NASA; do not use NASA insignia as decoration or imply NASA endorsement. | 2026-10-05 | Three excerpts (15–20.5 s; 23.5–25.7 s at 0.6×; 58.8–61.8 s at 0.6×), cropped and reframed, navy → ice duotone, grain, 24 fps, H.264. Recipe: `docs/video-brief.md` |
| USCGC Eagle under sail (hero loop) | `public/media/hero/hero-*.mp4` | DVIDS, DoD asset DOD_111728981 (U.S. Coast Guard) — **DVIDS page URL and credit to be recorded** | U.S. Government work, public domain (per DVIDS); no implied endorsement | 2026-10-05 | Excerpt 2–7 s, cropped, darkened, navy → ice duotone |
| Bomber formation over the coast (hero loop) | `public/media/hero/hero-*.mp4` | DVIDS, DoD asset DOD_111020700 — **DVIDS page URL and credit to be recorded** | U.S. Government work, public domain (per DVIDS); no implied endorsement | 2026-10-05 | Excerpt 14.5–20 s, cropped, darkened, navy → ice duotone |
| Sunset from a ship's bridge (hero loop) | `public/media/hero/hero-*.mp4` | DVIDS, DoD asset DOD_111796027 (U.S. Navy) — **DVIDS page URL and credit to be recorded** | U.S. Government work, public domain (per DVIDS); service members shown only in silhouette from behind | 2026-10-05 | Excerpt 46–50.5 s, cropped, navy → ice duotone |
| Summit emblem (shield logo) | `public/brand/summit-logo.png` via `components/brand/SummitLogo.tsx` (footer only) | Organizer-provided (UF National Security Club, `FNSS Logo – Dark@2x.png`, the dark-background version) | Organizer-owned | 2026-11-17 | Flat outer background made transparent, cropped to its edges, resized to 1100 px wide |
| Team headshots (7) | `public/people/*.webp` (Team page) | Organizer-provided (`Headshots/Team/Summit_Hangar_Relit/`; background replaced and relit by the organizers) | Organizer-provided for the summit site | 2026-12-07 | None |
| Advisor headshots (9) | `public/people/*.jpg` (Team page) | Organizer-provided (`Headshots/Advisors/`). Original photographers not recorded. | Organizer-provided for the summit site | 2026-12-06 (Maria Tranquilli 2026-12-07, Dr. Ben Amaba 2026-12-08) | Cropped square, resized to 720 px at most, converted to JPEG |
| 2027 Sponsorship Prospectus (PDF) | `public/docs/` (Get Involved, footer) | Organizer-provided | Organizer-owned | 2026-12-06 | Document title corrected (it read "Updated Draft"); pages unchanged |

## Regenerating the map geometry

```bash
# Download the two source files (not committed) to any folder outside the repo, then:
npm run geo:build -- <path>/cb_2024_us_state_500k.zip <path>/ne_10m_admin_0_countries.zip
```

This rewrites `content/florida/projection.ts` (small; safe for client components) and `content/florida/geometry.ts` (path data; server components only).

## Recommended assets not yet added

These would strengthen later milestones. Each needs a source and license entry here before it is committed.

| Asset | Where it would be used | Preferred source | Format |
|---|---|---|---|
| 5–7 archival images (early naval aviation at Pensacola, WWII training, early Cape Canaveral launches, MacDill, SOUTHCOM) | Why Florida, history plates | NASA Image Library, Naval History and Heritage Command, State Archives of Florida (Florida Memory), DVIDS — confirm each item's rights statement | JPG at least 2400 px on the long edge → `public/history/<era-id>.jpg` |
| AI-generated b-roll (coastline, sea lane, port) | Homepage hero loop | Generated by organizers from prompts in `docs/video-brief.md`, on a paid plan granting commercial use (record tool, plan, and terms per clip) | 16:9 video at 1920×1080 or larger → `assets-src/video/`, then encoded per the brief |
| One contemporary Space Coast launch photo | Why Florida, Space Coast region | NASA (public domain); verify commercial-provider image licenses individually | JPG 2880×1620 plus a 1200×1500 mobile crop → `public/florida/` |
| Organizer logos | Footer, Partners | Provided by each organization, with permission | SVG preferred → `public/orgs/<org-id>.svg` |
| Bathymetry (optional texture) | Dark map sections | NOAA / GEBCO | Processed into SVG contours, recorded here first |

DoD and other government imagery is generally public domain, but it must not imply endorsement. Avoid unit insignia, seals, and identifiable service members presented as endorsing the summit.
