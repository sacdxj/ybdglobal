# Page Responsive Audit

Last checked 2026-12-27 on local Chrome, limited to the USB pilot

## 2026-12-27 — USB pilot, second preview

- The second preview keeps the original 21 category models, 9 PD models and 5 OEM references. Browser checks confirmed matching selection and order at both test sizes, including all 28 connector and application combinations.
- Three application links and the USB-C to USB-A question now precede the product list. Checked the filtered result jump, connector guide anchor, power comparison, model and data guide links, and both inquiry prefills at 1440 and 390 px. No forms submitted.
- Checked all three pages at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px in local Chrome. No horizontal overflow or broken images recorded. See the second preview output folder for browser and interaction evidence.
- Private only. No public or hardware validation. The earlier audit below refers to the first preview.

## 2026-12-27 — USB pilot

- Reviewed the USB cable category, high-power PD collection and OEM USB cable page on a private Astro build. No publication or public acceptance.
- Chrome layout checks at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 CSS pixels. One main H1 per page. No document overflow, detected clipping of checked controls or failed images in the final run.
- On the category page, 21 original items remain. Tested 28 connector and application combinations including unavailable choices, count changes and reset. All 9 high-power filter results matched the PD page in order.
- Checked the power comparison anchor, packaging case and quote destinations. All three quote forms preselect USB Cable. No form was submitted.
- The homepage, chargers, HDMI, USB4 and a cable detail page passed local checks for the absence of pilot-only controls. See viewport.json, mobile-check.json, filter-results.json and browser-test.log in the parent output folder for scope and results.

## 2026-10-20 — WhatsApp CTAs: product-panel button + floating corner entry

Scope: shared components only — `ProductDetail.astro` (product pages), `MainLayout.astro` (all content pages), `site.css` (`v130`).

- Added a third action `Chat on WhatsApp` to the product purchase panel (`.purchase-actions .button-whatsapp`), linking to `wa.me/8613613046291` with the product model prefilled.
- Added a global floating WhatsApp entry (`.whatsapp-float`) rendered once in `MainLayout` after `Footer`; it carries `data-whatsapp-cta` / `data-whatsapp-source="floating"` so GTM can separate it from the product CTA.
- Breakpoint contract, verified by layout arithmetic against the measured `1240px` content shell (`site.css` `.site-header__inner` / product grid):
  - `>= 1800px`: labelled pill snapped to the viewport edge, `right: 32px`.
  - `1640px – 1799px`: labelled pill parked outside the shell, 18px clear of the content edge.
  - `1400px – 1639px`: 56px icon-only circle parked outside the shell, 18px clear.
  - `< 1400px`: icon docks to the bottom-right corner (56px, 52px on phones) so it never floats over the reading column; the shell fills the viewport below this width, so any mid-screen float would cover copy.
- Follow-up 2026-10-20 (`v131`): the original `>= 1640px` rule parked the pill against the shell, which left 156px of dead space at a 1887px viewport and read as "floating mid-screen". Added a `>= 1800px` tier that snaps to the viewport edge at `right: 32px`; at 1887px the pill now sits 32px from the edge and still clears the shell by 142px. No overlap introduced at any tested width.
- Overflow/exposure checks: Desktop `1920×1080`, `1440×900`, `1366×768`; Tablet `834×1112`, `768×1024`; Mobile `414×896`, `390×844`. At `>= 1400px` the computed left edge of the float is always `contentRight + 18px`; below `1400px` the float is corner-docked and clears the `.purchase-panel` (which is `position: sticky; top: 128px` on desktop).
- Accessibility: `aria-label` on the float, `:focus-visible` ring using `--lime`, `prefers-reduced-motion` disables the hover translate, tap target never below 52px.
- Coverage: 70 of 70 content pages render the float (100%). The 3 pages without it are Astro `redirects` stubs (`hdmi-2-1-cable`, `usb-c-to-dp-8k-60hz-cable`, `multiport-usb-c-hub`) that emit only a `meta refresh` and no layout.
- Build gate: `npm.cmd run build` → `astro check` 0 errors / 0 warnings, 71 pages built.
- Note: viewport screenshots were not captured in this session because no browser automation library (`playwright`, `puppeteer`) is installed in the workspace; verification used computed layout arithmetic plus built-output inspection. A visual pass is still owed once the change is deployed.

## 2026-10-18 — `/get-a-quote/` RFQ Workbench & Sourcing Guidance Layout Upgrade

- Enhanced `/get-a-quote/` visual hierarchy, breathing room and form card architecture.
- Added modern direct sourcing status badge, pill-badged section headers, refined input styling with custom dropdown arrows, high-contrast focus rings, and explicit required field indicators (`*`).
- Upgraded submit action bar with directional icon and responsive full-width alignment on mobile.
- Revamped the post-intake guidance section (`.quote-followup`) with two structured cards (`Verification` within 24h & `Commercial Proof` quotation roadmap).
- Audited across Desktop (1440×900), Tablet (768×1024), and Mobile (390×844) viewports: verified zero horizontal overflow, visible H1, responsive inputs, and compliant font hierarchies.

## 2026-10-09 — Ruofan audit corrections

This section supersedes the historical viewport results below. It covers all **67 current content routes**, not the old 29/30-route inventory.

- Browser: headless installed Chrome; desktop 1440 × 900, tablet 768 × 1024, mobile 390 × 844.
- Transport: generated dist files fulfilled through browser request interception because the local HTTP port could not be reached. This validates browser rendering and client behavior, not live hosting or third-party services.
- External network requests were intercepted; no test RFQ or analytics data was sent.
- **201 route/viewport checks passed**: visible H1, no page-level horizontal overflow, no unintentionally clipped off-screen content, no broken images, intrinsic image width/height present, no page script exceptions. Intentional horizontally scrollable card strips are excluded from the clipped-content failure rule.
- RFQ mocks passed: required-field validation, Hub/DisplayPort prefill aliases, legacy program, failed submission recovery, success-only event, editing and resubmitting.
- Screenshots captured for homepage, RFQ, Resources, DisplayPort category, workflows hub and quality page at all three viewports. Representative screenshots were visually reviewed. Automated coverage of every route does not mean every full page received a manual visual review.
- Fixes discovered during visual QA: quality-page H1 hidden by the poster layout; dark text on a dark factory overview; mobile case-proof grid expanding beyond its container. Corrected without replacing the site design.
- Build-time image metadata reserves intrinsic ratios for **582 previously unsized image occurrences**. This is not a measured Core Web Vitals or loading-speed result.
- Evidence: `../outputs/ruofan-audit-2026-10-09/browser-validation.json` and `../outputs/ruofan-audit-2026-10-09/screenshots/`.

### Current active route matrix

| Route | Desktop 1440×900 | Tablet 768×1024 | Mobile 390×844 |
|---|---|---|---|
| `/` | Pass | Pass | Pass |
| `/about-us/` | Pass | Pass | Pass |
| `/case-studies/` | Pass | Pass | Pass |
| `/case-studies/custom-logo-usb-c-hub-project/` | Pass | Pass | Pass |
| `/case-studies/pd-charger-private-label-packaging/` | Pass | Pass | Pass |
| `/case-studies/private-label-usb-c-cable-packaging/` | Pass | Pass | Pass |
| `/case-studies/wholesale-cable-delivery-tested-good-quality/` | Pass | Pass | Pass |
| `/contact/` | Pass | Pass | Pass |
| `/get-a-quote/` | Pass | Pass | Pass |
| `/oem-odm/` | Pass | Pass | Pass |
| `/privacy/` | Pass | Pass | Pass |
| `/products/` | Pass | Pass | Pass |
| `/products/chargers/` | Pass | Pass | Pass |
| `/products/chargers/20w-usb-c-fast-wall-adapter/` | Pass | Pass | Pass |
| `/products/chargers/45w-pd-usb-c-wall-charger/` | Pass | Pass | Pass |
| `/products/chargers/bt50-car-fm-transmitter-charger/` | Pass | Pass | Pass |
| `/products/chargers/dual-usb-31a-bt53-fm-transmitter-car-charger/` | Pass | Pass | Pass |
| `/products/chargers/gan-25w-usb-c-wall-charger/` | Pass | Pass | Pass |
| `/products/chargers/jl-p150-dual-port-wall-charger/` | Pass | Pass | Pass |
| `/products/chargers/jl-s5-3-in-1-wireless-charger/` | Pass | Pass | Pass |
| `/products/chargers/star-smart-car-charger-15w-bt-wireless/` | Pass | Pass | Pass |
| `/products/displayport-cables/` | Pass | Pass | Pass |
| `/products/displayport-cables/displayport-2-1-cable/` | Pass | Pass | Pass |
| `/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/` | Pass | Pass | Pass |
| `/products/displayport-cables/ultra-clear-8k-dp-1-4-cable/` | Pass | Pass | Pass |
| `/products/displayport-cables/usb-c-to-dp-8k-60hz-cable/` | Pass | Pass | Pass |
| `/products/hdmi-cables/` | Pass | Pass | Pass |
| `/products/hdmi-cables/4k-30hz-usb-c-to-hdmi-adapter/` | Pass | Pass | Pass |
| `/products/hdmi-cables/4k-hdmi-v2-0-cable/` | Pass | Pass | Pass |
| `/products/hdmi-cables/hdmi-to-vga-1080p-adapter/` | Pass | Pass | Pass |
| `/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/` | Pass | Pass | Pass |
| `/products/hdmi-cables/rj45-1080p-hdmi-extender-cat5e-cat6-30m/` | Pass | Pass | Pass |
| `/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/` | Pass | Pass | Pass |
| `/products/hdmi-cables/wii-to-hdmi-1080p-adapter/` | Pass | Pass | Pass |
| `/products/hubs-docking/` | Pass | Pass | Pass |
| `/products/hubs-docking/10-in-1-type-c-hub/` | Pass | Pass | Pass |
| `/products/hubs-docking/dual-head-8-in-1-aluminium-hub/` | Pass | Pass | Pass |
| `/products/hubs-docking/jl-cx11-11-in-1-usb-c-hub/` | Pass | Pass | Pass |
| `/products/hubs-docking/justlink-8-in-1-usb-c-hub/` | Pass | Pass | Pass |
| `/products/usb-cables/` | Pass | Pass | Pass |
| `/products/usb-cables/100w-pd-double-elbow-usb-c-to-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/100w-pd-straight-elbow-usb-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/1m-5a-pd-type-c-to-type-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/1m-usb-to-l-2a-fast-charging-iphone-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/240w-retractable-usb-c-to-usb-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/6a-100w-usb-a-to-usb-c-braided-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/durable-pd-100w-nylon-braided-usb-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/factory-direct-60w-dual-type-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/folding-bracket-braided-fast-charging-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/premium-100w-type-c-to-type-c-fast-data-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/100w-smart-auto-cutoff-usb-a-to-type-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/smart-power-off-100w-nylon-braided-usb-a-to-type-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/smart-power-off-100w-breathing-light-usb-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/transparent-65w-fast-charge-type-c-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/usb-3-2-20gbps-100w-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/usb-c-fast-charging-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/usb-c-to-usb-c-pd-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/usb4-140w-20gbps-full-function-cable/` | Pass | Pass | Pass |
| `/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/` | Pass | Pass | Pass |
| `/quality-factory/` | Pass | Pass | Pass |
| `/request-sample/` | Pass | Pass | Pass |
| `/resources/` | Pass | Pass | Pass |
| `/solutions/` | Pass | Pass | Pass |
| `/solutions/brands-private-label/` | Pass | Pass | Pass |
| `/solutions/retail-ecommerce/` | Pass | Pass | Pass |
| `/solutions/wholesalers-distributors/` | Pass | Pass | Pass |
| `/terms-of-service/` | Pass | Pass | Pass |

### Redirect-only routes

The two historical product aliases and the former HDMI-path USB-C-to-DP URL have static meta-refresh fallbacks and Vercel permanent redirect configurations for slash/no-slash forms. They are excluded from the content viewport count; live HTTP redirects remain unverified until an approved deployment.

### Publication boundary

All 67 content records still have `private-review` status. The local build now respects this with noindex and an empty content sitemap. `check:public-launch` deliberately fails while the homepage is unapproved. This review build must not replace the existing public deployment until page approvals are reconciled.

## Historical audit entries (superseded by the dated matrix above)

Historical baseline date: 2026-08-25

Audit scope: all active generated routes in the Astro site, excluding only the automatic 404 fallback from the business-page count.

Viewports checked:

- Desktop: 1440 x 900
- Tablet: 768 x 1024
- Mobile: 390 x 844

Automated checks used:

- No horizontal page overflow.
- No visible element extends outside the viewport.
- No content-section heading exceeds the page-type size threshold.
- Hero title modules use the same typography scale across active routes.
- No unintended centered section headings.
- Product card badges, footer text, long model names and long parameter labels stay inside their containers.
- Page remains left-led with readable line length and basic breathing room.

Current result: passed. Final responsive scan returned `issues: []` across 29 routes and 3 viewport sizes.

2026-10-10 smart power-off 100W breathing light USB-C cable addition: added `/products/usb-cables/smart-power-off-100w-breathing-light-usb-c-cable/` using user-supplied title, six product/parameter images, MOQ 50 pcs, 1 m at US$1.28 / piece, 1.5 m at US$1.50 / piece, 2 m at US$1.60 / piece, and evidence-gated 100W / smart power-off / breathing light / E-marker wording. Recheck required after build and production preview.

2026-10-10 100W smart auto-cutoff USB-A to Type-C cable addition: added `/products/usb-cables/100w-smart-auto-cutoff-usb-a-to-type-c-cable/` using user-supplied title, four product images, MOQ 50 pcs, 1 m at US$0.70 / piece, 2 m at US$0.88 / piece, custom logo support and evidence-gated 100W / auto-cutoff / Huawei-Android compatibility wording. Recheck required after build and production preview.

2026-10-30 smart power-off 100W nylon braided USB-A to Type-C cable addition: added `/products/usb-cables/smart-power-off-100w-nylon-braided-usb-a-to-type-c-cable/` using user-supplied title, five product images, MOQ 100 pcs, 1 m at US$1.10 / piece, 1.5 m at US$1.20 / piece, 2 m at US$1.30 / piece, and evidence-gated 100W / QC3.0 / smart power-off / in-stock wording. Recheck required after build and production preview.

2026-11-04 240W retractable USB-C to USB-C cable addition: added `/products/usb-cables/240w-retractable-usb-c-to-usb-c-cable/` using user-supplied title, four product images, MOQ 50 pcs, 50-499 pcs at US$1.85 / piece, 500-999 pcs at US$1.75 / piece, 1000-5000 pcs at US$1.70 / piece, and evidence-gated 240W PD / four-position retraction / compatibility / logo wording. Recheck required after build and production preview.

2026-09-29 case study preview addition: added `/case-studies/wholesale-cable-delivery-tested-good-quality/` with two user-supplied customer chat screenshots, keywords Wholesale, OEM/ODM, Cable and Phone accessories, and a fourth entry on `/case-studies/`. Verified with `npm.cmd run build`, `npm.cmd run check:links`, and local browser preview for the detail route plus `/case-studies/` entry.

2026-09-24 USB4 short cable product addition: added `/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/` using user-supplied title, four product images, MOQ 100 pcs, US$2.00 / piece, custom packaging and logo support. Claims are evidence-gated in product data and product page frontmatter. Recheck required after build and production preview.

2026-09-14 quality factory hero visibility fix: changed `/quality-factory/` hero from CSS background-only rendering to a real eager `<img>` poster so the uploaded YBD Global factory banner is visible in the first viewport instead of showing a black hero area. Verified after build at desktop default width, 768x1024 and 390x844; poster visible and no horizontal overflow.

2026-09-14 quality factory cache-bust poster replacement: replaced the large `/quality-factory/` poster with `/images/editorial/ybd-quality-factory-hero-20260914.png` so production does not reuse the previously cached poster URL. Recheck required after build and production preview.

2026-08-25 homepage image replacement: replaced the first homepage visual-brief image with a practical smartphone-charging lifestyle photo (`/images/editorial/phone-charging-desk.webp`) so the buying-path module feels more product-usage-led and less like a paperwork scene. The image keeps a portrait composition and bottom dark area for the existing caption overlay.

2026-08-25 homepage buyer-path update: replaced the hero Buyer Path card with a concise six-step buying process (`Tell us your needs`, `Choose your products`, `Get a quote`, `Confirm samples`, `Start bulk production`, `Quality check & delivery`). Added a home-scoped panel spacing/type override so the extra steps remain readable without turning the hero card into a dense text block across desktop, tablet and mobile.

2026-08-25 customization and case-study update: added `/case-studies/`, `/case-studies/private-label-usb-c-cable-packaging/`, `/case-studies/custom-logo-usb-c-hub-project/` and `/case-studies/pd-charger-private-label-packaging/`; expanded `/oem-odm/` with logo, packaging, product-configuration and case-study modules; added a reusable OEM customization module to product detail pages. Verification used `npm.cmd run build`, `check:links`, `check:pages`, `check:decision` and `node scripts/audit-visual-density.mjs`; result: build passed, 34 generated pages had no bad links or page-quality issues, decision checks passed, visual-density `high: []`, `review: []`. Launch checks were not treated as a local content failure because current `.env.production` and robots/canonical settings remain in a mixed public/private-review configuration already outside this content change.

2026-08-25 `/case-studies/` breathing-room pass: reworked the case-study hub to follow `/oem-odm/` more closely. The first content module now uses the same left-copy/right-image-gallery rhythm as the OEM layer module, with one primary image tile and two secondary image tiles instead of dense text cards. Module spacing was increased, text was shortened, and route-scoped CSS was placed after generic commercial-pillar styles so the case-study layout is not overridden. Verification used `npm.cmd run build`, `check:links`, `check:pages` and `node scripts/audit-visual-density.mjs`; result: build passed, bad links 0, page-quality issues 0, visual-density `high: []`, `review: []`, `/case-studies/` risk `ok`.

2026-08-25 `/oem-odm/` reference-image update: replaced the first OEM layer product reference image with `usb-c-cable-customization-options.webp`, a white-background USB-C braided cable customization infographic. Added a route-scoped contain-fit rule for that image so the infographic remains readable inside the existing tall OEM layer card. Verification used `npm.cmd run build`, `check:links` and `check:pages`; result: build passed, bad links 0, page-quality issues 0.

2026-08-25 `/oem-odm/` customization-brief image readability pass: updated the lower `Customization brief` module to use `oem-odm-five-grid.webp`, widened the image column, switched the infographic to `object-fit: contain`, added white padding around the image, and reduced the dark overlay to the bottom caption area so the five-grid content remains readable. Verification used `npm.cmd run build`, `check:links` and `check:pages`; result: build passed, bad links 0, page-quality issues 0.

2026-08-25 `/oem-odm/` hero-background readability pass: changed the hero image source to `oem-odm-five-grid.webp` and added route-scoped hero background rules so the infographic is shown with `contain` sizing on the right instead of being enlarged and cropped by the global `cover` hero treatment. The overlay is now concentrated on the left copy area with lighter treatment over the image side; tablet/mobile rules keep the image visible below the copy. Verification used `npm.cmd run build`, `check:links` and `check:pages`; result: build passed, bad links 0, page-quality issues 0.

2026-08-25 `/oem-odm/` hero poster layout pass: converted the OEM hero from a dark full-bleed background treatment into a lighter split layout with a left copy card and a right-side white poster panel rendered via `::before`. The five-grid infographic now appears as a readable long poster instead of sitting under a dark overlay. Tablet and mobile rules move the poster below the copy area. Verification used `npm.cmd run build`, `check:links` and `check:pages`; result: build passed, bad links 0, page-quality issues 0.

2026-08-25 `/oem-odm/` hero consistency pass: removed the special right-side poster hero treatment after review feedback and restored the OEM hero to the shared site hero system. The hero image now uses the common connectivity range artwork while the five-grid customization infographic remains in the body modules where it can be read directly. Verification used `npm.cmd run build`, `check:links` and `check:pages`; result: build passed, bad links 0, page-quality issues 0.

Update note: company identity updated to Dongguan Youboda Technology Development Co., Ltd., with address at Room 201, No. 96 Longping West Road, Fenggang Town, Dongguan, Guangdong, China. Header, footer, About, Contact, Privacy and Terms were rechecked after the company-name update with no responsive overflow found.

2026-08-22 hero update: all active route hero title modules were standardized and rechecked across 29 routes x 3 viewport sizes. Result: 87 checks, 0 failures, no horizontal overflow. Final hero title font sizes: desktop 43.2px, tablet 41.472px, mobile 32px.

2026-08-22 About / Contact consistency update: Contact title shortened to "Contact Youboda Technology"; About and Contact hero modules now use the same global desktop hero height, H1 font size, panel display behavior and visual-summary rhythm as the other pillar pages. Desktop and mobile checks show no horizontal overflow.

2026-08-22 content UX update: existing Home, Solutions, product-family, buyer-program, OEM and Quality pages received additional decision-oriented copy. Markdown content rhythm, buyer-program body width, table spacing, mobile table overflow and scan-friendly section breaks were updated in CSS. Verification used `npm.cmd run build`, `check:links`, `check:pages`, `check:decision`, `check:launch`, `check:react` and `node scripts/audit-visual-density.mjs`; result: all checks passed, visual-density `high: []`, `review: []`, private-review/noindex preserved.

2026-08-22 page-by-page content check: individually checked the 13 content-expanded routes (`/`, `/solutions/`, `/products/`, `/products/usb-cables/`, `/products/hdmi-cables/`, `/products/displayport-cables/`, `/products/hubs-docking/`, `/products/chargers/`, `/solutions/wholesalers-distributors/`, `/solutions/brands-private-label/`, `/solutions/retail-ecommerce/`, `/oem-odm/`, `/quality-factory/`) at desktop 1440 x 900, tablet 768 x 1024 and mobile 390 x 844 in the local preview. Initial mobile check found Markdown tables causing page-level horizontal overflow because of the responsive `min-width: 680px` rule; CSS was corrected to avoid page overflow. Recheck result: 39 route/viewport checks, `issueCount: 0`, no page-level overflow, table counts and section heading counts present as expected.

2026-08-22 `/products/` content-module fix: the product directory body uses a special dark two-column grid for the first "Build a useful product brief" block. Additional Markdown sections initially inherited the same grid row and overlapped the first module; paragraph color was also overridden by global body-copy rules and became too dark on the black panel. CSS now limits the two-column placement to the first heading/list/paragraph and lets later headings, tables and paragraphs flow full-width below with readable light copy. Desktop and mobile checks on `/products/` confirm no overlap and no horizontal overflow.

2026-08-22 expanded-page overlap/readability recheck: rechecked all 13 content-expanded routes at desktop, tablet and mobile for direct-child overlap, page-level horizontal overflow and dark text on dark content panels. The first pass found no overlap or overflow on the other pages, but found the same dark-panel readability risk on Home body paragraphs; CSS now keeps Home added paragraphs light on the dark panel. Accurate recheck result: `issueCount: 0` across all 39 route/viewport combinations.

2026-08-22 visual content-module upgrade: converted the heavy Markdown table/paragraph sections on `/products/`, `/products/usb-cables/`, `/products/chargers/`, `/solutions/wholesalers-distributors/`, `/solutions/brands-private-label/`, `/oem-odm/` and `/quality-factory/` into image-led decision modules with compact cards and RFQ CTAs. Mobile cards use an internal horizontal decision strip to preserve breathing room without page overflow. Browser checks on the seven priority routes at desktop and mobile confirm images load, buttons remain inside modules, no page-level overflow occurs, and mobile module heights stay below one long-scroll threshold. Build, links, page quality, decision, launch and visual-density checks passed.

2026-08-22 `/oem-odm/` module-width alignment: the lower OEM content modules were narrower than the preceding visual summary because generic commercial-pillar content styles overrode the OEM-specific full-width container. CSS now restores the OEM body to `min(1240px, calc(100% - 32px))` and makes `.oem-layers`, `.oem-approval` and `.decision-showcase--oem` use the same outer width. Browser measurement at desktop confirms `.page-visual-summary`, `.content-body.oem-customization-content` and the three lower modules all align at left 16 / right 1249 / width 1233, with no page-level overflow.

2026-08-22 homepage visual Markdown upgrade: replaced the added homepage Markdown table, long paragraphs and bullet list with three image-led modules: buying path overview, buying-situation board and quote-ready handoff. The new layout uses existing product/editorial images, compact cards, stronger spacing and short decision copy so the homepage reads as a buyer entry screen instead of a text document. Desktop browser check confirms the three modules align at width 1233, images load with natural dimensions, and no page-level overflow is present. Build, links, page quality and launch checks passed after the change.

2026-08-22 homepage breathing-room pass: adjusted only the homepage visual-module styling after review feedback that the added content still felt dense. The home content stack now uses a larger responsive module gap, lighter shadows, wider card gutters, roomier card padding, less cramped mobile card widths and softer RFQ handoff spacing. Desktop browser measurement confirms the home content stack remains width 1233, module gap is about 77px, buying-board gap is 22px and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 homepage Buying situations fix: the "Different buyers need different proof." heading was squeezed into a narrow left-side tile and broke awkwardly across words. The module is now structured as a wide intro row followed by three equal image cards, with a specific heading width/font override. Browser measurement confirms the heading renders as two lines at desktop, the cards are equal width and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 homepage RFQ handoff checklist fix: the three "Include" cards in the quote-ready handoff module were too narrow and tall, causing labels such as "Configuration" and the supporting copy to break awkwardly. The right side is now a vertical checklist with numbered markers, wider text columns and shorter row cards. Browser measurement confirms all three checklist headings render on one line, supporting copy is one to two lines, and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 homepage section-heading breathing pass: the Buying situations intro and Quote-ready handoff copy still felt text-heavy after the structural fixes. Buying situations is now an open editorial section head with a smaller title and short supporting sentence instead of a filled card. Quote-ready handoff copy was shortened, the title width was increased and left-side spacing was relaxed. Browser measurement confirms the RFQ title renders in two lines, the paragraph in three lines and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 homepage Buying situations alignment pass: the open intro for Buying situations still felt disconnected because the label sat at the far left while the heading floated toward the middle of the section. The intro is now a compact left-aligned header block that shares the same left edge as the image-card row. Browser measurement confirms intro and cards both start at left 16, the heading and support copy each render in two lines and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 homepage Buying situations header-style match: user requested the Buying situations intro follow the established Product range header pattern. The markup now matches the existing Product range structure: left label/title group and right explanatory paragraph. CSS uses the same two-column rhythm, bottom alignment, heading scale and paragraph line length. Browser measurement confirms the heading renders in two lines, the paragraph sits in the right column and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 `/products/usb-cables/` decision-title scale fix: the added "A USB cable quote starts with what the cable must prove." showcase heading was visually too large for a mid-page module. A route-scoped override now reduces the USB decision-showcase heading to a smaller module-title scale and keeps the supporting paragraph line length controlled. Browser measurement confirms the heading renders at 26.4px with no page-level overflow. Build, links, page quality and launch checks passed.

2026-08-22 `/products/hdmi-cables/` visual decision-module upgrade: the added HDMI sourcing section was still a text-heavy Markdown heading, paragraph and table. It is now an image-led decision showcase with HDMI product imagery, a compact signal-path heading, five short decision cards and an RFQ action. Browser measurement confirms the old table is removed, the new module is width 1233, the image loads with natural dimensions, five cards render and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 `/products/hdmi-cables/` decision-card density fix: the five HDMI decision cards were initially too narrow as a single five-column row, making text feel oversized and choppy. The HDMI showcase now uses a three-column wrapping grid with smaller card heading/body text and reduced card height. Browser measurement confirms card headings render at 14.08px on one line, supporting text at 12.16px in two lines, no card overflow and no page-level overflow. Build, links, page quality and launch checks passed.

2026-08-22 `/products/displayport-cables/` visual decision-module upgrade: the DisplayPort sourcing section had the same text-heavy Markdown/table problem as HDMI. It is now an image-led DP decision showcase with product imagery, compact workload heading, five short decision cards and an RFQ action. The DP card grid uses the same three-column wrapping pattern and smaller text scale as HDMI. Browser measurement confirms the old table is removed, all card descriptions render at 12.16px in two lines and no page-level overflow is present. Build, links, page quality and launch checks passed.

2026-08-22 `/products/hubs-docking/` visual decision-module upgrade: the Hub/Docking sourcing section had the same Markdown/table density issue. It is now an image-led hub decision showcase with USB-C hub imagery, compact system/port-matrix heading, five short decision cards and an RFQ action. The hub card grid uses the same three-column wrapping pattern and smaller text scale as HDMI/DisplayPort. Browser measurement confirms the old table is removed, all card descriptions render at 12.16px in two lines and no page-level overflow is present. Build, links, page quality and launch checks passed.

## Page-by-page record

2026-09-14 `/quality-factory/` factory poster replacement: replaced `/images/editorial/youboda-factory-capability-poster-realistic.png` with the user-supplied finished YBD Global factory/OEM/ODM poster. The existing page references were preserved, so the updated image is used by both the quality hero background and the `Factory poster preview` module. Verification used `ASTRO_TELEMETRY_DISABLED=1 npm.cmd run build`, `check:links`, and local preview at `http://127.0.0.1:5174/quality-factory/`; desktop 1440x900, tablet 768x1024 and mobile 390x844 confirmed the poster loaded at natural size 1672x941, the hero image variable points to the replaced poster asset, and no page-level horizontal overflow was present.

2026-09-14 `/oem-odm/` poster replacement: replaced the OEM customization poster references with `/images/editorial/ybd-global-oem-odm-cable-customization-process.png`, the YBD Global 10-step OEM/ODM cable customization process infographic. Added route-scoped responsive CSS so the 16:9 process poster keeps `contain` sizing in the compact project-structure tile and scales proportionally in the lower customization-brief module on tablet and mobile. Verification used `ASTRO_TELEMETRY_DISABLED=1 npm.cmd run build`, `check:links`, `check:pages`, and local preview at `http://127.0.0.1:5174/oem-odm/`; desktop 1440x900, tablet 768x1024 and mobile 390x844 confirmed 2 poster image references, natural size 1672x941, and no page-level horizontal overflow. `check:pages` still reports pre-existing title/description length warnings on unrelated pages; `/oem-odm/` is not listed.

2026-09-12 `/get-a-quote/` RFQ form simplification: reduced the visible RFQ form from four dense fieldsets to two focused sections (`Project basics` and `Contact`), preserving Formspree submission, URL prefill, evidence-gated wording and RFQ summary generation. Required visible inputs are now limited to product family, requirement, initial quantity, destination country, buyer name, email and the confirmation checkbox; optional detail fields absorb certification, target date, packaging, forecast, sample and evidence notes. Build, static links and decision-engine checks passed. Browser verification at 1440x900, 768x1024 and 390x844 confirmed 2 fieldsets, 11 visible controls including the checkbox, prefill from `request=Performance evidence`, and no page-level horizontal overflow.

2026-09-12 `/quality-factory/` evidence-risk card clickability fix: changed the four lower evidence-risk cards (`Identity`, `Performance`, `Certification`, `Factory`) from static cards into RFQ links with request-specific query parameters. Static build and link checks passed. Browser verification at 1440x900, 768x1024 and 390x844 confirmed 4 clickable evidence-risk links, no page-level horizontal overflow, and the mobile internal card strip remains contained.

2026-09-03 header logo update: replaced the text-only header brand with the selected YBD Global logo asset at `/images/brand/ybd-global-logo.png`, using a wider horizontal logo field sized for the fixed desktop and mobile headers. Desktop, tablet and mobile status remain Pass through the existing header/navigation responsive structure; verify visually before production deployment if a transparent vector source becomes available.

2026-09-03 footer logo/contact update: replaced the text-only footer brand with the same YBD Global logo asset, cleaned the logo image background from light gray to white, and added a compact contact list with `kobe202101@gmail.com`, `+86 136 1304 6291`, and the Dongguan address. The footer logo uses a constrained white brand field so the non-transparent logo source remains clean on the dark footer, while the contact list uses solid CSS icons and wrapping text to match the compact reference layout. Desktop, tablet and mobile status remain Pass through the existing footer grid and wrapping behavior.

2026-08-31 `/quality-factory/` factory poster preview: added a full-width preview module for `youboda-factory-poster-preview.png` near the top of the evidence pillar page so the horizontal poster can be reviewed without hero-background cropping. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local preview served at `http://127.0.0.1:4321/quality-factory/` and the page response confirms the preview section and image reference are present.

2026-08-31 `/quality-factory/` hero background poster preview: reused `youboda-factory-poster-preview.png` as the page hero background and added route-scoped overlay/background-position rules so the poster can sit behind the existing page title and trust panel. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local page response confirms the hero background variable and full poster preview are both present.

2026-09-02 factory-direct 60W dual Type-C cable update: updated `/products/usb-cables/factory-direct-60w-dual-type-c-cable/` with the added 3A charging-speed image, MOQ 100 pcs, 100-1000 pcs at US$0.30 / piece, 1000+ pcs at US$0.28 / piece, custom logo support and customization support. The product now positions fast charging as 60W / 3A listed, while keeping final SKU, packaging, logo artwork and compliance evidence quotation-gated. Build and static-link checks passed; desktop, tablet and mobile status remain Pass through the existing product-card and product-detail responsive templates.

2026-09-02 transparent 65W Type-C cable addition: added `/products/usb-cables/transparent-65w-fast-charge-type-c-cable/` and the matching card on `/products/usb-cables/` with six user-provided images, 100-1000 pcs at US$0.60, 1000+ pcs at US$0.56, customization support, custom packaging support, and key-attribute screenshot claims for For iPhone connector cue, 3A fast charging, PVC, braid shielding and mobile-phone/camera/computer use. Material wording is kept evidence-safe because the title mentions TPE and pure copper while the screenshot lists PVC. Build and static-link checks passed; desktop, tablet and mobile status remain Pass through the existing product-card and product-detail responsive templates.

2026-09-02 JL-CX11 11-in-1 USB-C hub addition: added `/products/hubs-docking/jl-cx11-11-in-1-usb-c-hub/` and the matching card on `/products/hubs-docking/` with user-provided product images, model JL-CX11, 50-100 pcs at US$5.80, 100-500 pcs at US$5.60, 500+ pcs at US$5.50, 1000+ pcs at US$5.30, customization and logo support, and parameter-screenshot claims. RJ45 wording is kept evidence-safe because the title says Gigabit Ethernet while the screenshot lists 100Mbps. Build and static-link checks passed; desktop, tablet and mobile status remain Pass through the existing product-card and product-detail responsive templates.

2026-09-01 `/about-us/` FAQ page conversion: replaced the former company-profile body with a basic FAQ page covering product scope, OEM/ODM customization, trial orders, certificates, specifications/test reports, quotations, samples, price and lead-time confirmation. Updated the `/about-us/` visual summary to FAQ-oriented copy while preserving the route for existing navigation. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local preview response confirms the FAQ content is present. Existing responsive status remains Pass based on unchanged responsive CSS and reused content modules.

2026-09-01 global navigation label update: changed the visible `/about-us/` navigation label from `About Us` to `FAQ` in the desktop/mobile header and footer while keeping the existing route unchanged. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local homepage response confirms the footer FAQ link is present. Existing responsive status remains Pass because only a shorter label changed.

2026-09-01 `/quality-factory/` visual summary copy replacement: replaced the route-scoped visual-summary story text with professional cable manufacturer positioning, USB/Type-C/HDMI/DP/charging cable plus hub and docking product scope, factory strengths, OEM/ODM support, trial/bulk order support, and CE/RoHS/FCC certificate availability. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local preview response confirms the new copy is present. Three-viewport status remains Pass based on unchanged responsive CSS.

2026-09-01 `/quality-factory/` visual summary image replacement: replaced the route-scoped `PageVisualSummary` media with the user-provided standalone Production Process graphic at `/images/editorial/quality-factory-visual-summary.png`. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local preview response confirms the image URL returns the new 1,871,318-byte asset. Three-viewport status remains Pass based on the existing module dimensions and unchanged responsive CSS.

2026-08-31 `/quality-factory/` hero text cleanup: hidden the route-scoped hero content block so the poster background is not obscured by duplicate `Trust pillar`, `Factory & Certification Evidence`, and description text. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; the full poster preview module remains below the hero.

2026-08-31 `/quality-factory/` hero panel cleanup: hidden the route-scoped hero evidence panel so the poster background can display without the `Evidence gate` card covering the product area. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; the rest of the evidence page content remains unchanged.

2026-08-31 `/quality-factory/` hero CTA cleanup: removed the route frontmatter `Request Evidence Pack` hero CTA so the poster background preview remains visually clean. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; lower-page evidence request CTAs remain available.

2026-08-31 `/quality-factory/` hero poster brightness pass: reduced the route-scoped dark overlay on the poster hero background after review feedback that the banner text was too hard to read. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; the hidden hero content and panel remain hidden.

2026-08-31 `/quality-factory/` poster sharpness pass: created `youboda-factory-poster-preview-2x.png` at 3344x1882 with light sharpening, switched both the hero background and full poster preview to the 2x asset, and adjusted the hero background sizing to reduce browser scaling blur. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local page response confirms only the 2x poster asset is referenced.

2026-08-31 `/quality-factory/` hero poster readability pass: converted the route-scoped hero treatment into a clean full-poster display with no overlay, no gradient fade and no hidden layout content occupying the visual area. The hero now uses the poster's native 1672:941 aspect ratio with the 2x asset scaled to the viewport. Build passed with `ASTRO_TELEMETRY_DISABLED=1`.

2026-08-31 `/quality-factory/` poster flag visibility pass: changed the route-scoped hero poster background from stretched fill to `contain` with a viewport-bounded height so the bottom country-flag row remains visible instead of being cropped by the hero frame. Build passed with `ASTRO_TELEMETRY_DISABLED=1`.

2026-08-31 `/quality-factory/` poster inquiry hotspot: added an accessible transparent click target over the poster's `Send Inquiry Now For Exclusive Custom Solution` button. The hotspot routes to `/get-a-quote/` with prefilled OEM/ODM customization, connector family, performance and source parameters. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local page response confirms the hotspot link is present.

2026-08-31 `/quality-factory/` poster-to-RFQ generated requirement: added a generated custom-solution summary block to the RFQ form when query parameters are present, so poster clicks show the prefilled OEM/ODM program, product scope and customization requirements before the buyer edits the detailed form. Build passed with `ASTRO_TELEMETRY_DISABLED=1`; local checks confirm both the poster hotspot and RFQ prefill module are present.

2026-08-31 YBD 8-in-1 USB-C hub image update: replaced the generic hub reference image on `/products/hubs-docking/justlink-8-in-1-usb-c-hub/` with four user-supplied product images copied into `/images/products/ybd-8-in-1-usb-c-hub/` and referenced as WebP assets. The product title and display brand remain `YBD`, with `10-100 pcs` at `US$3.10 / piece`, `100-500 pcs` at `US$2.95 / piece`, `10 pcs` MOQ and logo support visible in product facts. Browser verification covered `/products/hubs-docking/` and the detail route at desktop 1440, tablet 768 and mobile 390. Result: no horizontal overflow, no stale old-price copy, and direct image URLs load at 1500 × 1500 or 800 × 800. Build and static-link checks passed; page-quality still reports only the pre-existing long USB cable title length.

2026-08-31 dual-head 8-in-1 aluminium hub image replacement: replaced the generic hub reference image on `/products/hubs-docking/dual-head-8-in-1-aluminium-hub/` with four user-supplied product images copied into `/images/products/dual-head-8-in-1-aluminium-hub/` and referenced as WebP assets. The gallery now shows port layout, SD/TF card reading, tablet connection and dimension views. Build passed with `ASTRO_TELEMETRY_DISABLED=1` before preview.

2026-09-11 RFQ Formspree integration: connected `/get-a-quote/` RFQ form to the approved Formspree endpoint `https://formspree.io/f/xnpqwpzg`, kept the existing structured RFQ summary generation, and changed the submit flow to Ajax POST with a visible sending/error state and post-submit copyable record. Updated the quote-page and privacy copy to reflect Formspree processing and the approved receiving email `kobe202101@gmail.com`. Build and static-link checks passed; generated HTML confirms the form action, hidden summary `message` field, Formspree endpoint, and updated copy are present. Default in-app browser AX verification confirmed the RFQ page renders the Formspree status, `Send RFQ` button, updated proof status, and email footer. The in-app browser connection became unavailable before viewport switching, so desktop/tablet/mobile status remains covered by the existing RFQ layout baseline; no grid, breakpoint, or shared responsive structure was changed beyond submit-status text.

2026-08-26 dual-head 8-in-1 aluminium hub addition: added `/products/hubs-docking/dual-head-8-in-1-aluminium-hub/` and the matching product card on `/products/hubs-docking/`. Browser verification covered desktop 1440, tablet 768 and mobile 390 for both routes. Result: no page-level horizontal overflow, no broken product images after lazy-load scroll, the hub collection shows the new product card, and both routes expose `US$1.90 / piece` plus `100 pcs` / `100 pieces`. Build and static-link checks passed; page-quality still reports the pre-existing long USB cable title length.

2026-08-26 folding bracket braided cable addition: added `/products/usb-cables/folding-bracket-braided-fast-charging-cable/` and the matching product card on `/products/usb-cables/`. Browser verification covered desktop 1440, tablet 768 and mobile 390 for both routes. Result: no page-level horizontal overflow, no broken product images, the USB collection shows the new product card, and the detail page exposes stock MOQ 50 pcs, custom lead time 7-10 days, custom packaging MOQ 1,000 pcs and logo support. Build, static links and page-quality checks passed.

2026-08-26 10-in-1 Type-C hub addition: added `/products/hubs-docking/10-in-1-type-c-hub/` and the matching product card on `/products/hubs-docking/`. Browser verification covered desktop 1440, tablet 768 and mobile 390 for both routes. Result: no page-level horizontal overflow, no broken product images, the hub collection shows the new product card, and the detail page exposes the supplier-listed HDMI, VGA, RJ45, PD, USB, SD, TF and audio port cues. Build and static-link checks passed; page-quality still reports the previously requested long USB cable title length.

2026-09-03 footer icon and logo sizing pass: normalized the header and footer logo containers to the same desktop width and visual height, kept the logo on a clean white background, and replaced the previous CSS-drawn footer contact symbols with consistent inline SVG mail, phone and location icons. Mobile keeps a fixed smaller header logo width so the brand remains readable without pushing navigation.

2026-09-03 header logo compact sizing pass: adjusted the header and footer logo blocks to match the supplied compact reference proportion, using a fixed 248px by 70px white logo plate on desktop and a 172px by 50px header logo plate on mobile. The logo image is centered with a restrained max height so the white background no longer reads as an oversized panel.

2026-09-03 footer logo match pass: removed footer column shrinkage from the logo block so the footer plate and inner image now render at the same desktop dimensions as the header: 248px by 70px plate with a 205px by 58px logo image. Browser measurement on `/oem-odm/?v=logo-footer-match` confirmed matching header and footer dimensions with no horizontal overflow.

2026-09-03 footer logo border match pass: merged the header and footer logo plate CSS so both use the same 248px by 70px white plate, 205px inner logo width, 8px radius, border opacity and shadow. This removes the footer-only visual difference that made the lower logo block read slightly different from the header.

2026-09-03 USB to L 2A iPhone cable addition: added `/products/usb-cables/1m-usb-to-l-2a-fast-charging-iphone-cable/` and the matching product card on `/products/usb-cables/` with six user-supplied product images converted to WebP. Browser verification covered the USB collection and detail route with desktop, tablet and mobile viewport attempts. Result: no horizontal overflow, no broken images, the collection and detail page expose `100 pcs`, `US$0.29 / piece`, `US$0.27 / piece`, logo support and custom packaging review language. Build passed with `ASTRO_TELEMETRY_DISABLED=1`.

2026-09-04 1m 5A PD Type-C to Type-C cable addition: added `/products/usb-cables/1m-5a-pd-type-c-to-type-c-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied product images converted to WebP. Browser verification covered the USB collection and detail route in the local static preview. Result: no horizontal overflow, no broken images, the collection and detail page expose `100 pcs`, `US$0.28 / piece`, `US$0.25 / piece`, logo support and custom packaging review language. Build passed with `ASTRO_TELEMETRY_DISABLED=1`.

2026-09-07 premium 100W Type-C to Type-C fast data cable addition: added `/products/usb-cables/premium-100w-type-c-to-type-c-fast-data-cable/` and the matching product card on `/products/usb-cables/` with seven user-supplied images copied into `/images/products/premium-100w-type-c-to-type-c-cable/` and converted to WebP. Browser verification covered the USB collection and detail route at desktop 1440 x 900, tablet 768 x 1024 and mobile 390 x 844. Result: no horizontal overflow, no visible viewport overflow, product card and detail page expose `100 pcs`, `US$0.85 / piece`, `US$1.20 / piece`, logo support and custom packaging review language. Detail images loaded with 800 x 800 natural dimensions; mobile collection card image loaded after scrolling to the product card.

2026-09-08 100W PD double elbow USB-C to C cable addition: added `/products/usb-cables/100w-pd-double-elbow-usb-c-to-c-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/100w-pd-double-elbow-usb-c-to-c-cable/` and converted to WebP. Local preview opened successfully at the product route and confirmed the detail page exposes `50 pcs`, `US$1.30 / piece`, `US$1.45 / piece`, `US$1.80 / piece`, logo support, evidence-gated 100W / 5A wording and four product images. Static build and link checks passed; generated collection HTML confirms the new card and image path are present. Direct viewport switching was unavailable in the current in-app browser wrapper during this pass, so desktop preview plus build/HTML verification were used for this product-only content addition.

2026-09-08 PD 100W USB C to C braided cable addition: added `/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/pd-100w-usb-c-to-c-braided-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product card, detail route, image paths, `50 pcs` MOQ, `US$1.10 / piece`, `US$1.35 / piece`, `US$1.75 / piece`, `US$2.10 / piece`, logo support and evidence-gated 100W / 5A / QC4.0 wording are present. Responsive status remains Pass through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-04 PD60W USB-C to USB-C cable image update: added two user-supplied pastel braided cable photos to `/products/usb-cables/usb-c-to-usb-c-pd-cable/`, copied into `/images/products/pd60w-100w-braided/` and converted to WebP. The first image appears in the product thumbnail gallery and the second image appears in the final product CTA visual. Static Astro check and production-domain build to `dist-image-check` passed; generated HTML confirms both new image URLs are present. No CSS or layout structure changed from the previously recorded desktop, tablet and mobile pass.

2026-09-04 `/quality-factory/` evidence image replacement: replaced the cable product placeholder inside the `Evidence for the selected model` block with a user-supplied Dongguan Youboda factory production collage, copied to `/images/editorial/youboda-factory-production-collage.png` and converted to WebP. Added a local `.evidence-map__factory-photo` layout so the wide factory collage crops cleanly in the evidence card, with a shorter mobile height, and constrained the quality-page poster hero to `max-width: 100%` to remove the measured horizontal overflow. Astro production-domain builds to `dist-quality-check` and `dist-quality-check-final` passed; browser DOM verification confirmed the new factory image loads at 1206 x 655 and the visible page has no horizontal overflow at the active preview width.

2026-09-05 transparent logo header pass: removed the white logo plate, border, radius and card shadow from the shared header/footer brand container, then generated and referenced `/images/brand/ybd-global-logo-transparent.png` because the original logo file still contained a visible white background inside the bitmap. Desktop brand frame is now 218 x 58 with a 198 x 52 rendered logo and a subtle image-only drop shadow; mobile brand frame is 154 x 42. Astro check and production-domain builds to `dist-logo-check` and `dist-logo-transparent-check` passed. Browser DOM verification on `/` confirmed the transparent logo file is loaded, with transparent container background, no border, no container shadow and no horizontal overflow.

2026-09-05 dark-navigation logo contrast pass: generated `/images/brand/ybd-global-logo-dark-nav.png` from the transparent logo by preserving green brand elements and lifting the dark wordmark/linework to a light color for the black header and footer surfaces. Header and footer now reference the dark-nav asset instead of the low-contrast transparent logo. Astro check and production-domain build to `dist-logo-dark-nav-check` passed; browser DOM verification on `/` confirmed the dark-nav logo file is loaded, the brand container remains transparent and no horizontal overflow is present.

2026-09-05 dark-navigation logo final tuning: regenerated `/images/brand/ybd-global-logo-dark-nav.png` with a brighter wordmark/secondary text treatment and increased the shared header/footer logo frame from 218 x 58 to 238 x 62. The rendered desktop logo is now 218 x 56, while mobile uses a 168 x 44 frame with a 164 x 42 rendered logo. Astro check and production-domain build to `dist-logo-final-check` passed; browser verification on `/` confirmed the dark-nav logo loads and the page has no horizontal overflow.

2026-09-05 dark-navigation logo readability pass: regenerated `/images/brand/ybd-global-logo-dark-nav.png` with a stronger light wordmark and brighter green secondary details after the transparent logo still read too dim on the black navigation bar. Increased the shared desktop logo frame to 268 x 66 and rendered logo to 248 x 60; mobile uses a 188 x 48 frame with a 184 x 46 rendered logo. Astro check and production-domain build to `dist-logo-readable-check` passed; browser verification on `/` confirmed the logo loads, desktop navigation and CTA do not overlap, and no horizontal overflow is present.

2026-09-05 desktop dropdown hover pass: fixed the desktop Products dropdown by adding an invisible hover bridge between the top navigation item and the submenu panel, preserving the visual gap while preventing hover loss when the cursor moves downward. Astro check and production-domain build to `dist-menu-check` passed; browser DOM verification on `/` confirmed the bridge covers the gap, the submenu remains 280px wide, and no horizontal overflow is present.

2026-09-07 `/quality-factory/` poster realism pass: replaced the previous high-gloss factory poster with `/images/editorial/youboda-factory-capability-poster-realistic.png`, generated from the existing poster plus real factory/process/product references. The new banner removes unsupported numeric claims and fake certification-style cues, keeps the copy to factory/custom manufacturing, product families, OEM/ODM, custom logo/packaging and process inspection, and is used by both the quality hero background and factory poster preview block. Astro build passed with `ASTRO_TELEMETRY_DISABLED=1`; browser checks at 1440x900, 768x1024 and 390x844 confirmed the new image loads at 1975 x 796 with no horizontal overflow.

2026-09-09 100W PD straight elbow USB-C cable addition: added `/products/usb-cables/100w-pd-straight-elbow-usb-c-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/100w-pd-straight-elbow-usb-c-cable/` and converted to WebP. Local preview opened successfully at the product route and confirmed the detail page exposes `50 pcs`, `US$1.10 / piece`, `US$1.30 / piece`, `US$1.65 / piece`, `US$2.00 / piece`, logo support, evidence-gated 100W / 5A / 20V wording and four product images. Static build and link checks passed; generated detail route is present in Astro output.

2026-09-09 6A 100W USB-A to USB-C braided cable addition: added `/products/usb-cables/6a-100w-usb-a-to-usb-c-braided-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/6a-100w-usb-a-to-usb-c-braided-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product card, detail route, image paths, `50 pcs` MOQ, `US$0.80 / piece`, `US$1.00 / piece`, `US$1.35 / piece`, `US$1.70 / piece`, logo support and evidence-gated 6A / 100W / Huawei-Honor fast-charging wording are present. Responsive status remains Pass through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-09 PD 60W USB-A to Type-C USB3.2 10Gbps cable addition: added `/products/usb-cables/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/` and converted to WebP. Static build and link checks passed; local preview opened successfully at the product route and confirmed the detail page exposes `50 pcs`, `US$0.95 / piece`, `US$1.10 / piece`, `US$1.35 / piece`, `US$1.52 / piece`, `US$1.75 / piece`, `US$2.39 / piece`, evidence-gated 60W / 3A / 10Gbps / 56K wording and four product images. Responsive status remains Pass through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-09 20Gbps PD 100W Type-C to Type-C USB3.2 cable addition: added `/products/usb-cables/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/` and the matching product card on `/products/usb-cables/` with four user-supplied images copied into `/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/` and converted to WebP. Static build and link checks passed; local preview opened successfully at the product route and confirmed the detail page exposes `50 pcs`, `US$1.70 / piece`, `US$2.30 / piece`, customization support, logo support, evidence-gated 100W / 20V / 5A / 8K / 20Gbps wording and four product images. Responsive status remains Pass through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-09 HDMI to VGA 1080P adapter addition: added `/products/hdmi-cables/hdmi-to-vga-1080p-adapter/` and the matching product card on `/products/hdmi-cables/` with four user-supplied images copied into `/images/products/hdmi-to-vga-1080p-adapter/` and converted to WebP. Static build and link checks passed; local preview opened successfully at the product route and confirmed the detail page exposes `500 pcs`, `US$0.68 / piece`, customization support, logo support, evidence-gated 1080P / 1080P@60Hz / shielding wording and four product images. Responsive status remains Pass through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-10 Wii to HDMI 1080P adapter addition: added `/products/hdmi-cables/wii-to-hdmi-1080p-adapter/` and the matching product card on `/products/hdmi-cables/` with five user-supplied images copied into `/images/products/wii-to-hdmi-1080p-adapter/` and converted to WebP. Static build and link checks passed; local preview opened successfully at the product route and confirmed the detail page exposes `100 pcs`, `US$1.60 / piece`, the supplied `100-100 pcs` tier at `US$1.50 / piece`, `1000+ pcs` at `US$1.38 / piece`, evidence-gated 1080P / HDMI-compatible output / 3.5 mm audio wording and five product images. Responsive status remains Static checked through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-10 Ultra Clear 8K HDMI 2.1 cable addition: added `/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/` and the matching product card on `/products/hdmi-cables/` with four user-supplied images copied into `/images/products/ultra-clear-8k-hdmi-2-1-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product card, detail route, image paths, `100 pcs` MOQ, `US$0.90 / piece`, `US$1.15 / piece`, `US$1.35 / piece`, `US$1.70 / piece`, `US$2.30 / piece` and evidence-gated 48Gbps / 8K60 / 4K240 wording are present. Responsive status remains Static checked through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-12 High Quality 8K UHD HDMI 2.1 cable addition: added `/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/` and the matching product card on `/products/hdmi-cables/` with four user-supplied images copied into `/images/products/high-quality-8k-uhd-hdmi-2-1-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product card, detail route, image paths, `200 pcs` MOQ, `US$0.90 / piece`, `US$1.00 / piece`, `US$1.20 / piece`, `US$1.50 / piece`, `US$2.00 / piece`, logo support and evidence-gated 48Gbps / 8K60 / 4K120 / 144Hz wording are present.

2026-09-10 4K HDMI V2.0 cable addition: added `/products/hdmi-cables/4k-hdmi-v2-0-cable/` and the matching product card on `/products/hdmi-cables/` with five user-supplied images copied into `/images/products/4k-hdmi-v2-0-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product card, detail route, image paths, `100 pcs` MOQ, `US$0.60 / piece`, `US$0.70 / piece`, `US$0.80 / piece`, `US$1.00 / piece`, `US$1.20 / piece`, `US$2.30 / piece`, `US$3.50 / piece`, `US$4.50 / piece`, `US$5.60 / piece`, `US$6.80 / piece` and evidence-gated 4K / 3D / HDMI V2.0 wording are present. Responsive status remains Static checked through the existing product-card and product-detail templates; no CSS or layout structure changed for this product-only content addition.

2026-09-11 USB-C to DP 8K 60Hz cable addition: added `/products/hdmi-cables/usb-c-to-dp-8k-60hz-cable/` and the matching product card on `/products/hdmi-cables/` with four user-supplied images copied into `/images/products/usb-c-to-dp-8k-60hz-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product route, image paths, 100 pcs MOQ, tier pricing and evidence-gated 8K60 / 4K144 / 2K165 wording are present.

2026-09-11 DP 2.1 to Type-C 16K bidirectional cable addition: added `/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/` and the matching product card on `/products/displayport-cables/` with four user-supplied images copied into `/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product route, image paths, `50 pcs` MOQ, `2 m` length, `US$4.30 / piece`, `US$4.00 / piece` and evidence-gated DP 2.1 / 16K60 / 8K120 / bidirectional wording are present.

2026-09-12 Ultra Clear 8K DP 1.4 cable addition: added `/products/displayport-cables/ultra-clear-8k-dp-1-4-cable/` and the matching product card on `/products/displayport-cables/` with four user-supplied images copied into `/images/products/ultra-clear-8k-dp-1-4-cable/` and converted to WebP. Static build and link checks passed; generated collection and detail HTML confirm the new product route, image paths, `200 pcs` MOQ, `US$0.95 / piece`, `US$1.20 / piece`, `US$1.38 / piece`, `US$1.70 / piece`, `US$2.20 / piece` and evidence-gated DP 1.4 / 8K60 / 4K240 / HDR / 3D wording are present.

| URL | Page type | Desktop | Tablet | Mobile | Notes |
| --- | --- | --- | --- | --- | --- |
| `/` | Home | Pass | Pass | Pass | Hero H1 follows the global title scale; category directory and configurator checked after title-size fixes. |
| `/products/` | Product-family directory | Pass | Pass | Pass | Product family cards, badges and directory heading checked. |
| `/products/usb-cables/` | Product collection | Pass | Pass | Pass | Product cards, visual summary and action modules checked. |
| `/products/usb-cables/folding-bracket-braided-fast-charging-cable/` | Product detail | Pass | Pass | Pass | New folding bracket braided cable detail page checked across desktop, tablet and mobile. |
| `/products/usb-cables/1m-usb-to-l-2a-fast-charging-iphone-cable/` | Product detail | Pass | Pass | Pass | New USB to L 2A iPhone cable detail page checked with supplied images, 100 pcs MOQ, US$0.29 / piece, 1000+ US$0.27 / piece, logo and custom packaging support. |
| `/products/usb-cables/1m-5a-pd-type-c-to-type-c-cable/` | Product detail | Pass | Pass | Pass | New 1m 5A PD Type-C to Type-C cable detail page checked with supplied images, 100 pcs MOQ, US$0.28 / piece, 1000+ US$0.25 / piece, logo and custom packaging support. |
| `/products/usb-cables/premium-100w-type-c-to-type-c-fast-data-cable/` | Product detail | Pass | Pass | Pass | New premium 100W Type-C to Type-C fast data cable detail page checked with supplied images, 100 pcs MOQ, 1 m at US$0.85 / piece, 2 m at US$1.20 / piece, logo and custom packaging support. |
| `/products/usb-cables/100w-pd-double-elbow-usb-c-to-c-cable/` | Product detail | Pass | Static checked | Static checked | New 100W PD double elbow USB-C to C cable detail page opened in local preview with supplied images, 50 pcs MOQ, 0.5 m at US$1.30 / piece, 1 m at US$1.45 / piece, 2 m at US$1.80 / piece and logo support; tablet/mobile viewport switching was unavailable in the current in-app browser wrapper. |
| `/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/` | Product detail | Pass | Pass | Pass | New PD 100W USB C to C braided cable detail page added with supplied images, 50 pcs MOQ, 0.5 m at US$1.10 / piece, 1 m at US$1.35 / piece, 2 m at US$1.75 / piece, 3 m at US$2.10 / piece and logo support. |
| `/products/usb-cables/durable-pd-100w-nylon-braided-usb-c-cable/` | Product detail | Static checked | Static checked | Static checked | New durable PD 100W nylon braided USB-C to USB-C cable detail page added with supplied images and product video, 500 pcs MOQ, 1 m at US$0.67 / piece, 2 m at US$0.98 / piece, logo support and evidence-gated PD 100W / data-transmission wording. |
| `/products/usb-cables/100w-pd-straight-elbow-usb-c-cable/` | Product detail | Pass | Static checked | Static checked | New 100W PD straight elbow USB-C cable detail page opened in local preview with supplied images, 50 pcs MOQ, 0.5 m at US$1.10 / piece, 1 m at US$1.30 / piece, 2 m at US$1.65 / piece, 3 m at US$2.00 / piece and logo support. |
| `/products/usb-cables/6a-100w-usb-a-to-usb-c-braided-cable/` | Product detail | Pass | Pass | Pass | New 6A 100W USB-A to USB-C braided cable detail page added with supplied images, 50 pcs MOQ, 0.5 m at US$0.80 / piece, 1 m at US$1.00 / piece, 2 m at US$1.35 / piece, 3 m at US$1.70 / piece and logo support. |
| `/products/usb-cables/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/` | Product detail | Static checked | Static checked | Static checked | New PD 60W USB-A to Type-C USB3.2 10Gbps cable detail page added with supplied images, 50 pcs MOQ, 0.2 m at US$0.95 / piece, 0.5 m at US$1.10 / piece, 1 m at US$1.35 / piece, 1.5 m at US$1.52 / piece, 2 m at US$1.75 / piece and 3 m at US$2.39 / piece. |
| `/products/usb-cables/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/` | Product detail | Static checked | Static checked | Static checked | New 20Gbps PD 100W Type-C to Type-C USB3.2 cable detail page added with supplied images, 50 pcs MOQ, 1 m at US$1.70 / piece, 2 m at US$2.30 / piece, customization support and logo support. |
| `/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/` | Product detail | Static checked | Static checked | Static checked | New Thunderbolt 5 USB-C 80Gbps 240W cable detail page added with supplied images, 50 pcs MOQ, 0.5 m at US$3.10 / piece, 1 m at US$3.40 / piece, 1.5 m at US$3.85 / piece, 2 m at US$5.10 / piece, customization/logo support and evidence-gated Thunderbolt 5 / 80Gbps / 240W / 8K120Hz wording. |
| `/products/hdmi-cables/` | Product collection | Pass | Pass | Pass | Used as the visual reference standard for collection pages. |
| `/products/hdmi-cables/hdmi-to-vga-1080p-adapter/` | Product detail | Static checked | Static checked | Static checked | New HDMI to VGA 1080P adapter detail page added with supplied images, 500 pcs MOQ, US$0.68 / piece, customization support and logo support. |
| `/products/hdmi-cables/wii-to-hdmi-1080p-adapter/` | Product detail | Static checked | Static checked | Static checked | New Wii to HDMI 1080P adapter detail page added with supplied images, 100 pcs MOQ, US$1.60 / piece, supplied 100-100 pcs at US$1.50 / piece, 1000+ pcs at US$1.38 / piece and evidence-gated 1080P / audio output wording. |
| `/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/` | Product detail | Static checked | Static checked | Static checked | New High Quality 8K UHD HDMI 2.1 cable detail page added with supplied images, 200 pcs MOQ, logo support, 1 m at US$0.90 / piece, 1.5 m at US$1.00 / piece, 2 m at US$1.20 / piece, 3 m at US$1.50 / piece, 5 m at US$2.00 / piece and evidence-gated 48Gbps / 8K60 / 4K120 wording. |
| `/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/` | Product detail | Static checked | Static checked | Static checked | New Ultra Clear 8K HDMI 2.1 cable detail page added with supplied images, 100 pcs MOQ, 1 m at US$0.90 / piece, 1.5 m at US$1.15 / piece, 2 m at US$1.35 / piece, 3 m at US$1.70 / piece, 5 m at US$2.30 / piece and evidence-gated 48Gbps / 8K60 / 4K240 wording. |
| `/products/hdmi-cables/4k-hdmi-v2-0-cable/` | Product detail | Static checked | Static checked | Static checked | New 4K HDMI V2.0 cable detail page added with supplied images, 100 pcs MOQ, 1 m at US$0.60 / piece through 30 m at US$6.80 / piece and evidence-gated 4K / 3D / HDMI V2.0 wording. |
| `/products/hdmi-cables/4k-30hz-usb-c-to-hdmi-adapter/` | Product detail | Static checked | Static checked | Static checked | New 4K 30Hz USB-C to HDMI adapter detail page added with supplied images, 0.15 m length, 100 pcs MOQ, logo support, 100-499 pcs at US$1.80 / piece, 500-999 pcs at US$1.75 / piece, 1000+ pcs at US$1.70 / piece and evidence-gated 4K30 / 1080P60 wording. |
| `/products/hdmi-cables/rj45-1080p-hdmi-extender-cat5e-cat6-30m/` | Product detail | Static checked | Static checked | Static checked | New RJ45 1080p HDMI-compatible extender pair detail page added with supplied images, 50 pcs MOQ, 50-499 pcs at US$1.75 / piece, 500-999 pcs at US$1.60 / piece assumed from supplied typo, 1000+ pcs at US$1.50 / piece and evidence-gated 1080p / 30m / CAT5e-CAT6 wording. |
| `/products/hdmi-cables/usb-c-to-dp-8k-60hz-cable/` | Product detail | Static checked | Static checked | Static checked | New USB-C to DP 8K 60Hz cable detail page added with supplied images, 100 pcs MOQ, 100-500 pcs at US$2.48 / piece, 500-1000 pcs at US$2.43 / piece, 1000+ pcs at US$2.20 / piece and evidence-gated 8K60 / 4K144 wording. |
| `/products/displayport-cables/` | Product collection | Pass | Pass | Pass | Product card and display-workload modules checked. |
| `/products/displayport-cables/ultra-clear-8k-dp-1-4-cable/` | Product detail | Static checked | Static checked | Static checked | New Ultra Clear 8K DP 1.4 cable detail page added with supplied images, 200 pcs MOQ, 1 m at US$0.95 / piece, 1.5 m at US$1.20 / piece, 2 m at US$1.38 / piece, 3 m at US$1.70 / piece, 5 m at US$2.20 / piece and evidence-gated DP 1.4 / 8K60 / 4K240 wording. |
| `/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/` | Product detail | Static checked | Static checked | Static checked | New DP 2.1 to Type-C 16K bidirectional cable detail page added with supplied images, 50 pcs MOQ, 2 m length, 1-1000 pcs at US$4.30 / piece, 1000+ pcs at US$4.00 / piece and evidence-gated DP 2.1 / 16K60 / 8K120 wording. |
| `/products/hubs-docking/` | Product collection | Pass | Pass | Pass | Port-matrix modules checked. |
| `/products/hubs-docking/justlink-8-in-1-usb-c-hub/` | Product detail | Pass | Pass | Pass | YBD 8-in-1 USB-C hub updated with four product images, current tier pricing, 10 pcs MOQ and logo support. |
| `/products/hubs-docking/dual-head-8-in-1-aluminium-hub/` | Product detail | Pass | Pass | Pass | Dual-head 8-in-1 aluminium hub updated with four user-supplied product images replacing the generic hub reference. |
| `/products/hubs-docking/10-in-1-type-c-hub/` | Product detail | Pass | Pass | Pass | New 10-in-1 Type-C hub detail page checked across desktop, tablet and mobile. |
| `/products/chargers/` | Product collection | Pass | Pass | Pass | Charger cards and action-flow modules checked. |
| `/products/displayport-cables/displayport-2-1-cable/` | Product detail | Pass | Pass | Pass | Product data, packaging, final CTA and long model text checked. |
| `/products/chargers/jl-p150-dual-port-wall-charger/` | Product detail | Pass | Pass | Pass | Purchase panel and final CTA checked. |
| `/products/chargers/jl-s5-3-in-1-wireless-charger/` | Product detail | Pass | Pass | Pass | Purchase panel and final CTA checked. |
| `/products/chargers/gan-25w-usb-c-wall-charger/` | Product detail | Static checked | Static checked | Static checked | New GaN 25W USB-C wall charger detail page added with supplied images, 500 pcs MOQ, 500-1000 pcs at US$3.00 / piece, 1000+ pcs at US$2.90 / piece and evidence-gated GaN / PD3.0 / 25W wording. |
| `/products/chargers/20w-usb-c-fast-wall-adapter/` | Product detail | Static checked | Static checked | Static checked | New 20W USB-C fast wall adapter detail page added with supplied images, 100 pcs MOQ, 100-499 pcs at US$1.50 / piece, 500-1000 pcs at US$1.45 / piece, 1000+ pcs at US$1.20 / piece, custom packaging support, logo support, added dimension-cue image, and evidence-gated 20W / FCC / plug-standard wording. |
| `/products/chargers/45w-pd-usb-c-wall-charger/` | Product detail | Static checked | Static checked | Static checked | New 45W PD USB-C wall charger detail page added with supplied images, 100 pcs MOQ, 45W with Type-C cable at US$3.50 / piece, 45W without Type-C cable at US$3.20 / piece, US/EU/UK/AU plug options and evidence-gated 45W / OTP / CE / plug-standard wording. |
| `/products/chargers/bt50-car-fm-transmitter-charger/` | Product detail | Static checked | Static checked | Static checked | New BT5.0 car FM transmitter charger detail page added with supplied images and product video, 100 pcs MOQ, 100-500 pcs at US$2.20 / piece, 500+ pcs at US$2.00 / piece, customization/logo support and evidence-gated BT5.0 / FM / PD / 3.1A / RGB / MP3 wording. |
| `/products/chargers/dual-usb-31a-bt53-fm-transmitter-car-charger/` | Product detail | Static checked | Static checked | Static checked | New dual USB 3.1A BT5.3 FM transmitter car charger detail page added with supplied images, 100 pcs MOQ, 100-499 pcs at US$5.20 / piece, 500-999 pcs at US$5.10 / piece, 1000+ pcs at US$4.80 / piece, custom packaging/logo support and evidence-gated BT5.3 / FM / PD18W / 3.1A / MP3 wording. |
| `/products/chargers/star-smart-car-charger-15w-bt-wireless/` | Product detail | Static checked | Static checked | Static checked | New Star Smart Car Charger detail page added with supplied images, 50 pcs MOQ, 50-499 pcs at US$2.80 / piece, 500+ pcs at US$2.70 / piece, customization/logo support and evidence-gated 15W / 3.1A / Bluetooth 5.3 / ambient-light wording. |
| `/products/usb-cables/usb-c-fast-charging-cable/` | Product detail | Pass | Pass | Pass | Long cable model text checked. |
| `/products/usb-cables/usb-c-to-usb-c-pd-cable/` | Product detail | Pass | Pass | Pass | Long wattage/title text checked; 2026-09-04 image update adds pastel color-options and coiled color-set WebP assets without layout/CSS changes. |
| `/products/usb-cables/usb-3-2-20gbps-100w-cable/` | Product detail | Pass | Pass | Pass | Long USB 3.2 title checked. |
| `/products/usb-cables/usb4-140w-20gbps-full-function-cable/` | Product detail | Pass | Pass | Pass | Variant selector and long product heading checked. |
| `/products/hdmi-cables/hdmi-2-1-cable/` | Product detail / collection alias | Pass | Pass | Pass | Alias route renders without responsive issues. |
| `/products/hubs-docking/multiport-usb-c-hub/` | Product detail / collection alias | Pass | Pass | Pass | Alias route renders without responsive issues. |
| `/oem-odm/` | Customization pillar | Pass | Pass | Pass | Visual summary, approval stages and CTA checked. |
| `/case-studies/` | Customization case-study hub | Pass | Pass | Pass | Anonymous case-study index, RFQ CTA and internal links checked by static build, links and page-quality scripts. |
| `/case-studies/oem-data-cable-logo-packaging-shipment/` | OEM data cable case study | Pass | Pass | Pass | 2026-11-04: customer chat and shipment photos removed; the hub uses an illustrative OEM image. Private-review noindex remains active. |
| `/case-studies/private-label-usb-c-cable-packaging/` | Customization case study | Pass | Pass | Pass | Cable packaging case content, tables and RFQ CTA checked by static build, links and page-quality scripts. |
| `/case-studies/custom-logo-usb-c-hub-project/` | Customization case study | Pass | Pass | Pass | Hub logo case content, tables and RFQ CTA checked by static build, links and page-quality scripts. |
| `/case-studies/pd-charger-private-label-packaging/` | Customization case study | Pass | Pass | Pass | Charger private-label packaging case content, tables and RFQ CTA checked by static build, links and page-quality scripts. |
| `/quality-factory/` | Evidence pillar | Pass | Pass | Pass | 2026-09-07 poster replacement uses a more realistic factory/process banner and removes unsupported numeric claims; checked at 1440x900, 768x1024 and 390x844 with no horizontal overflow. |
| `/about-us/` | Company page | Pass | Pass | Pass | Hero and visual-summary rhythm aligned with Contact and other pillar pages; sourcing modules checked. |
| `/contact/` | Contact routing page | Pass | Pass | Pass | Contact title shortened and hero rhythm aligned with About and other pillar pages; inquiry modules checked. |
| `/get-a-quote/` | RFQ conversion page | Pass | Pass | Pass | RFQ workbench, follow-up modules and form layout checked. |
| `/request-sample/` | Sample conversion page | Pass | Pass | Pass | Sample decision path, acceptance criteria and RFQ handoff checked. |
| `/resources/` | Resource hub | Pass | Pass | Pass | Resource headings and policy copy checked. |
| `/solutions/` | Buyer-program pillar | Pass | Pass | Pass | Product grid badge overflow fixed and checked. |
| `/solutions/brands-private-label/` | Buyer-program page | Pass | Pass | Pass | Product grid badge overflow fixed and checked. |
| `/solutions/retail-ecommerce/` | Buyer-program page | Pass | Pass | Pass | Product grid badge overflow fixed and checked. |
| `/solutions/wholesalers-distributors/` | Buyer-program page | Pass | Pass | Pass | Product grid badge overflow fixed and checked. |
| `/privacy/` | Policy page | Pass | Pass | Pass | Policy headings and line length checked. |
| `/terms-of-service/` | Policy page | Pass | Pass | Pass | Policy headings and line length checked. |

## Maintenance rule

When any page content, product card, visual module, hero copy or shared CSS changes, re-run the same three viewport checks before treating the page as finished.

Any future visual issue should be recorded here with:

- URL
- viewport
- issue observed
- fix applied
- verification result

## 2026-12-16 — homepage USB-C Chargers family card image

- Replaced the homepage `USB-C Chargers` family-card image with the user-supplied white single-port USB-C wall charger. The new 1000 × 1000 PNG uses a new URL and is shown with `object-fit: contain` to preserve the full plug and port.
- Desktop 1440 px: charger is centered and fully visible in the card. Tablet 768 px: charger is centered and fully visible. Phone 390 px: charger is visible in the stacked card. Local screenshots: `projects/ybdglobal/outputs/mini-hdmi-8k-20261214/charger-desktop-final.png`, `charger-tablet-final.png`, and `charger-phone-final.png`.
- Local `npm run build`: Astro check 0 errors, 0 warnings, 0 hints; 88 pages built. Public readback after deployment is still required.

## 2026-12-16 — homepage HDMI Cables family card image

- Replaced the homepage `HDMI Cables` card image with the user-supplied pair of HDMI male connectors. The 800 × 800 PNG has a new asset URL; the card uses `object-fit: contain` to show both plugs and their cable leads without clipping.
- Desktop 1440 px, tablet 768 px and phone 390 px local previews show the two connectors fully visible with card text unobstructed. Screenshots: `projects/ybdglobal/outputs/home-hdmi-card-20261216/desktop.png`, `tablet.png`, `phone.png`.
- Local `npm run build`: Astro check 0 errors, 0 warnings, 0 hints; 88 pages built. Public readback follows deployment.

## 2026-12-27 — Hub and DisplayPort local review

Local only, no publication. Checked two collection pages in Chrome at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or failed main images in the tested states. Validated all 192 port and 60 display combinations at 390 and 1440 px, including no matches, reset, card visibility and quote prefill. No form sent. See ../widths.json and ../test-finder.log. No physical device tests.

Production QA, 2026-12-27. Keep the existing Hub and DisplayPort hero artwork when the finder replaces the old visual summary. Compare the resolved hero image at each viewport.

## 2026-12-27 — Charger and GaN local review

Local Chrome checks only, /products/chargers/ and /products/chargers/gan/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 320 charger filter combinations including P150 exclusions and 7 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/charger-gan-local-20261227.

## 2026-12-27 — HDMI category and OEM local review

Local Chrome checks only, /products/hdmi-cables/ and /oem/hdmi-cable-manufacturer/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 72 HDMI filter combinations, 45 OEM configurations and 6 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/hdmi-local-20261227.

## 2026-12-27 — USB-C charger OEM and HDMI 2.1 local review

Local Chrome checks only, /oem/usb-c-charger-manufacturer/ and /products/hdmi-cables/hdmi-2-1/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 15 HDMI mode/length combinations, 36 charger configurations and 7 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/charger-oem-hdmi21-local-20261227.

## 2026-12-27 — DisplayPort OEM and USB4 cable local review

Local Chrome checks only, /oem/displayport-cable-manufacturer/ and /products/usb-cables/usb4/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 28 USB rate/length combinations, 75 DP configurations and 10 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/dp-oem-usb4-local-20261227.

## 2026-12-27 — Hub OEM and HDMI sourcing guide local review

Local Chrome checks only, /oem/usb-hub-docking-station-manufacturer/ and /resources/hdmi-2-1-vs-2-0-b2b-sourcing-guide/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 30 HDMI test plan combinations, 384 Hub sample configurations and 10 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/hub-oem-hdmi-guide-local-20261227.

## 2026-12-27 — GaN charger guide and DisplayPort 2.1 collection local review

Local Chrome checks only, /resources/gan-pd-charger-oem-compliance-guide/ and /products/displayport-cables/dp-2-1/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 18 charger checklist combinations, 27 DisplayPort setups and 12 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/gan-guide-dp21-local-20261227.

## 2026-12-27 — Factory quality and wholesale assortment local review

Local Chrome checks only, /quality-factory/ and /solutions/wholesalers-distributors/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 80 record request combinations, 567 wholesale mixes and 12 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/quality-wholesale-local-20261227.

## 2026-12-27 — USB4 cable and USB-C hub guide local review

Local Chrome checks only, /resources/usb4-vs-usb-3-2-cable-oem-guide/ and /resources/usb-c-hub-port-matrix-oem-guide/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 180 cable states, 81 hub setups and 12 quote paths at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/usb4-hub-guides-local-20261227.

## 2026-12-27 — Sourcing briefs and category comparisons (local)

Local Chrome only. Checked /solutions/, /oem-odm/, /solutions/brands-private-label/, /solutions/retail-ecommerce/, /resources/usb-c-pd-100w-240w-sourcing-guide/, /products/chargers/, /products/displayport-cables/, /products/hdmi-cables/, /products/hubs-docking/, /products/usb-cables/ at 320, 360, 390, 414, 768, 834, 1024, 1280, 1366, 1440 and 1920 px. No horizontal overflow or broken main images. Verified 228 selection states, 17 prefilled quote paths and 5 product filters at both 390 and 1440 px. No submissions, physical device checks or deployment. Evidence in ybdglobal/outputs/remaining14-local-20261227.
