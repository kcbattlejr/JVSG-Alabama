# ADOW branding for the JVSG dashboard and SharePoint site

Source: ADOW Brand Guidelines (October 2025), kept in the untracked `temp/`
folder. Logos are **not committed**; the kit is assembled in
`temp/ADOW Branded Kit/` (`logos/`). Branding changes are visual only.
The dashboard remains a candidate list for qualified human review.

## Palette (from the brand guide)

| Use | Name | Hex |
|---|---|---|
| Banner, headings, table headers | Navy (2965 C) | `#02203F` |
| Page background | Warm Gray 1 | `#EFEDE4` / 50% tint `#F5F4EF` |
| Positive / on-track | Green (2412 C) | `#66D298` |
| Accent / info | Teal (2397 C) | `#3BB3BE` |
| Secondary accent | Blue (2115 C) | `#677BC9` |
| Chart tints | 50% tints | `#85DBAD` `#62C2CB` `#8595D4` |

Veteran-centric framing: navy banner with the title "Alabama Veterans Services,
JVSG: Serving Those Who Served", plain-language labels such as "Veterans to
review" instead of "records", and a footer "Candidate list for human review".
Use the primary ADOW and Workforce Alabama logos only. Do not use the ADOW seal.
Do not add flag or military-insignia imagery that is not in the approved folder.

## Fonts

Brand fonts are not used. The workbook and page keep their default fonts.

## 1. Brand the workbook (desktop Excel)

Do this on a **copy** of `JVSG_Dashboard_Overview.xlsx`; the workbook has Python
cells, query tables and charts that scripted rewriting would break. Do not run
`BuildOverview.ts` (it deletes and replaces `Overview`).

1. **Page Layout > Colors > Customize Colors**: Text/Background Dark 2 = `02203F`,
   Accent 1 = `3BB3BE`, Accent 2 = `66D298`, Accent 3 = `677BC9`,
   Accent 4 = `85DBAD`, Accent 5 = `62C2CB`, Accent 6 = `8595D4`. Name it
   "ADOW". Charts using theme colors recolor
   automatically.
2. In `demo/naswa_demo`, `BuildOverview.ts` now applies the ADOW palette and veteran-centric
   title; `AddAdowLogo.ts` adds the logo (see that README). On an existing sheet, fill the banner row range with `#02203F`, text white, title in
   the default font. Insert a few blank rows above the content only if the
   Overview has none; check formulas and Python references afterward.
3. **Insert > Pictures > This Device**: `ADOW-Type-Horizontal-White.png` on the navy
   banner, right-aligned (height about 0.6 in, lock aspect ratio). Keep clear
   space around the logo equal to its height; do not stretch, recolor or add
   effects. Right-click > **Edit Alt Text**: "Alabama Department of Workforce".
4. Tile fills: `#F5F4EF`; positive figures `#66D298`; headers `#02203F`.
   Sheet background stays white or `#F5F4EF`; keep text contrast high.
5. Save, then **Data > Refresh All** and confirm the Overview values are unchanged
   compared with the pre-branding copy. Save and keep the old version in
   version history.

## 2. Implement in the live SharePoint site

Test everything on a duplicate page first (page > **Save as template** or
**Duplicate**), then repeat on the live page.

1. **Site logo and name.** Site gear > **Change the look > Header**: layout
   "Standard", background **Dark** (navy). **Change the logo**: upload
   `ADOW-Type-Horizontal-White.png` as *Site logo* (rectangular) and
   `WA-Logo-Horz-White.png` is an acceptable alternative; skip the thumbnail. Tick "Show site title".
2. **Theme.** Gear > **Change the look > Theme > Customize** (or tenant admin
   `Add-SPOTheme`): Primary `#02203F`, Text `#02203F` on background `#FFFFFF`;
   accent teal `#3BB3BE`. Select the **Navigation** style that matches.
3. **Page banner.** On the dashboard page, use a **Hero** or **Image** web part
   only with approved assets; or add the logo through an **Image** web part
   above the Excel web part. Add alt text "Alabama Department of Workforce".
4. **Text.** Page title in the Heading style; add a short **Text** web part:
   "Serving those who served. Candidate list for qualified human review; not
   a decision." Use section background **Strong** (navy) for the banner section
   and **None** for the dashboard section.
5. **Excel web part.** Upload the branded workbook over the existing one (same
   name and folder, so the web part keeps its link; version history keeps the
   old copy). Reload the page and confirm it shows the saved `Overview` with the
   new colors and logo. Hard-refresh (Ctrl+F5) if the old picture persists.
6. **Permissions unchanged.** Keep `restricted/` and the page limited to the named
   reviewers. Branding never changes audience: do not publish the branded
   page more widely.
7. **Verify as a reviewer** (not the owner) in a private browser window: logo
   visible, text contrast legible, no layout shift.

## Rollback

Site gear > Change the look > Theme > Default; restore the previous workbook
version from **Version history**.
