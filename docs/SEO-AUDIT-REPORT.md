# Gomez Hospital SEO audit and implementation

Audit date: 11 December 2026 (Asia/Colombo). Production domain: https://gomezhospital.com. Local branch: `update-1.7`. No deployment, commit, push, or account changes are authorized by this task.

## Final cleanup and pre-deployment status

Final cleanup completed locally on 11 December 2026. Full-project ESLint passes with **zero errors and zero warnings**, TypeScript and the production build pass, and both existing SEO/data scripts pass. The 52-route HTTP audit and all 104 desktop/mobile browser checks were repeated successfully on the final production build. Search accepts both Awissawella/Avissawella spellings without changing visible affiliations; ENT and ENT Specialist both return Thimali Kiriella. Doctor/clinic records, Hanwella placement, existing redirects and the user's Hero edit are preserved.

The unsafe contact success message and reply-time promise have been removed. Online submission is explicitly unavailable and disabled until delivery configuration is approved. Existing phone/WhatsApp booking methods remain. No backend, service account, credentials or external patient-data transmission was introduced.

**Readiness:** local technical checks are green; publication remains subject to explicit deployment approval and owner review of business/medical content. Online form delivery is **not implemented or launch-ready** and must stay disabled unless the owner approves and validates a delivery option in section 26. Account actions, privacy decisions and field performance/indexing checks remain pending. No commit, push, new branch or deployment was performed.

## Audit checklist established before implementation

- [x] Inventory App Router routes, source data, shared metadata, schema, sitemap, robots and redirects.
- [x] Record existing changes: preserve `src/components/home/Hero.tsx`, including the user's 35-year wording. SHA-256: `7e8aec09159905837490b25cd57b50396b949a4304525bddfb1567afaa5db49b`.
- [x] Inspect live home, doctors and Hanwella pages; distinguish deployed content from local changes.
- [x] Inspect framework metadata, JSON-LD, robots, sitemap and redirect documentation for installed Next.js 16.2.6.
- [x] Establish lint/build and browser layout baselines before application edits.
- [x] Validate every public route, canonical, metadata, heading, link, image and JSON-LD payload.
- [x] Repair only confirmed SEO, accessibility, performance and telemetry privacy issues.
- [x] Preserve all doctor, branch, package, service and appointment source data.
- [x] Exercise existing searches, filters, booking controls, navigation and responsive layouts.
- [x] Record executed checks, limitations, external account work and prioritized recommendations.

## 1. Executive summary

Implemented and tested local SEO improvements without changing the website's visual design, medical data, prices, schedules, routes or booking destinations. The existing SEO foundation was already substantial; working metadata and crawl configuration were retained instead of rewritten. This report supersedes the historical findings in `docs/SEO-AUDIT.md`, which describes an earlier version without doctor profile pages and contains obsolete counts.

The final production build passes. All 52 canonical public pages, 32 doctor profiles, nine packages, 86 internal link destinations and eight redirects pass the HTTP audit. All 52 public pages also pass desktop and mobile browser checks, giving 104 viewport checks. The directory retains 32 doctors; Hanwella retains 31 visiting specialists/counsellors, including the four relocated doctors.

This is a local implementation, not a deployment or a claim of indexing/rankings. No Google, Bing, Business Profile or analytics account was accessed or changed. There are no verified keyword search-volume data or field Core Web Vitals measurements.

## 2. Architecture and initial audit findings

- Next.js 16.2.6, React 19.2.4, TypeScript, App Router under `src/app`, Tailwind 4. No API/backend or administrative routes are present in this repository.
- The production build statically renders ordinary pages and generates existing doctor, branch and package routes with `generateStaticParams`. There are 10 static content routes, one Hanwella branch, nine package details and 32 doctor profiles: 52 indexable pages. Framework 404/icon/metadata outputs account for the larger build-generation count of 59.
- Services are sections of `/services`, not separate detail routes. `/branches` is not a page; existing navigation correctly targets Hanwella. No extra location or medical article pages were created.
- `src/lib/seo.ts` already centralizes canonical and social metadata. Root metadata already defines a production metadata base, title template, locale, robots defaults and file-based icons.
- Existing sitemap and robots implementations were correct for the local source and were retained. No private/search query URLs or invented timestamps are in the sitemap.
- All directory and branch records already appear in initial HTML without entering a query. Client interactivity hydrates over this HTML.
- The previous Hanwella relocation left former doctor URLs absent or redirecting to an absent profile. A separate historical Sanjaya redirect also had no corresponding destination record.
- Hanwella had clinic schema but no specialist ItemList. Root schema overstated general opening hours and included an unsubstantiated price category; profile schema classified every credential string, including a registration number, as a degree.
- Search/filter controls and contact fields relied on placeholders without accessible names. Several event/promotion/footer headings skipped levels. Desktop branch navigation required hover; closed mobile navigation could remain keyboard reachable. The appointment modal lacked dialog semantics and focus management.
- A 390px Hanwella viewport exposed horizontal page overflow. The table's grid item could not shrink enough to use its existing local scrolling container.
- Existing Vercel telemetry was present without explicit query redaction. No GA4/GTM ID, search-engine verification token or consent implementation was found in application source.
- The live website is behind the local source: its fetched doctor page showed 36 entries. Local verified data has 32 after relocation. This task did not publish those differences.

## 3. Implemented global SEO improvements

Retained the existing production URL helper, metadata defaults, `en_LK` Open Graph locale, English document language, Sinhala font, default hospital photograph, icon assets, canonical conventions and social cards. Every public page has a unique title and description, one canonical and one H1, verified over production HTTP. Existing complete branded titles correctly bypass the root template.

Added stable WebPage entities alongside existing breadcrumbs, with AboutPage and ContactPage types on the appropriate pages. These reference the existing WebSite and Hospital identifiers rather than inventing separate organizations. Added a WebPage entity to the homepage. No artificial `hreflang` alternates were added: there are no equivalent language-specific URL routes.

## 4. Page-level changes

- **Hanwella:** localized title and channeling description; MedicalClinic locality and the user-confirmed alternate name, Gomez Channel & Medical Center Hanwella; structured specialist list; existing section anchor for relocated URLs; constrained image sizing and mobile grid sizing.
- **Doctor directory:** retained unique metadata, cards, filtering, dynamic counts and full server HTML; added an explicit directory identifier and record count to existing ItemList schema.
- **Existing doctor profiles:** retained names, specialties, affiliations, schedules and public URLs; kept raw source qualifications in descriptive text instead of claiming every qualification/registration string is a degree.
- **Packages:** retained all titles, descriptions, prices and bilingual test lists; added factual Service entities linked to the hospital, with no fabricated offers, expiry dates or clinical claims.
- **About and contact:** appropriate WebPage subtypes and accessible fields. Final cleanup preserves the form layout/fields, disables the unconfigured send button and replaces unsupported delivery promises with an explicit limitation and existing phone contact direction.
- **Events and promotions:** corrected heading hierarchy, preserving all content and CSS classes.
- **Other pages:** inherited the improved page/breadcrumb graph. Existing metadata was already unique and relevant and was retained. Full metadata inventory appears in Appendix A.

## 5. Keyword strategy and mapping

These are proposed opportunities grounded in current content and geography, not measured search volumes or guaranteed ranking terms. No commercial keyword account was available.

| Existing destination | Relevant intent and proposed keywords |
| --- | --- |
| `/` | Gomez Hospital; Gomez Hospital Sri Lanka; private hospital Avissawella; hospital Seethawakapura |
| `/about` | About Gomez Hospital; Gomez Hospital Avissawella history; hospital management |
| `/doctors` | Gomez channeling; doctor channeling Avissawella; specialist doctors Avissawella; doctor appointments Gomez Hospital |
| `/doctors/shakthiraj` | Dr. Shakthiraj; cardiologist Avissawella; cardiology channeling |
| `/doctors/thimali-kiriella` | Dr. Thimali Kiriella; ENT specialist Avissawella; ENT channeling |
| `/doctors/kanishka-samarasinghe` | Dr. Kanishka Samarasinghe; orthodontist Avissawella |
| Other existing doctor profiles | Each actual doctor name plus their source specialty and Avissawella channeling location; affiliated hospitals remain affiliations, not appointment locations |
| `/branches/hanwella` | Gomez Channel & Medical Center Hanwella; medical center Hanwella; doctor channeling Hanwella; specialist doctors Hanwella; cardiologist, dermatologist, gynaecologist and chest physician Hanwella; the four relocated doctor names |
| `/services#specialist-services` | Specialist services and channeling; linked to the canonical directory |
| Other `/services` sections | OPD Avissawella; laboratory services; pharmacy; diagnostic imaging; inpatient care; maternity care; ambulance; home nursing; other actually listed services |
| `/health-packages` | Health checkup packages Avissawella; Gomez health packages; health screening Sri Lanka |
| `/health-packages/a`–`/health-packages/i` | Individual general, smart, elder, cardiac and diabetic package names, as supplied in current data |
| `/collecting-centers` | Gomez sample collection centers; laboratory sample collection Karawanella, Yatiyanthota, Kithulgala, Meepe, Hanwella, Puwakpitiya, Avissawella and Eheliyagoda |
| `/contact` | Gomez Hospital phone number; Gomez Hospital address; Avissawella hospital directions and appointment contact |
| `/promotion`, `/event`, `/careers` | Branded discounts, community activities and actual listed healthcare jobs |

Search/filter URLs are interface states, not new landing pages or keyword destinations. National appointment terms are secondary opportunities; primary targeting remains the confirmed hospital and branch locations. No doorway pages, keyword lists in hidden HTML, fabricated volumes or unsupported service locations were added.

## 6. Doctor SEO and data preservation

Medical/business records in all 10 `src/data` files are preserved. Final cleanup changes only search normalization in `doctors.ts` and the icon TypeScript type in `clinics.ts`; the verification script compares their runtime records with HEAD and checks the other eight data files after newline normalization. There are no duplicate doctor slugs in the directory or duplicate names within Hanwella's list. All 32 directory names, visible specialty labels and hospitals are in initial HTML; all 32 profiles have Person schema and are in the sitemap.

Shakthiraj, Thimali Kiriella and Kanishka Samarasinghe each retain one record and profile. Their visible affiliations remain **Avissawella Base Hospital**, and Thimali's specialty remains **ENT Specialist**. Owner confirmation is required before changing those displayed values. Final cleanup resolves search independently: shared normalization maps the whole-word Awissawella spelling to Avissawella after punctuation normalization. Both spellings and case/separator variants return the same 21 affiliations through the existing search and suggestions. ENT and ENT Specialist both find Thimali; the ENT Specialist and clinic filters remain. No duplicate records/pages or hidden keyword content were added.

The four Hanwella doctors retain these exact details in visible HTML and new structured data:

| Doctor | Specialty | Affiliated hospital |
| --- | --- | --- |
| Dr. Rashanthi Perera | Obstetrician and Gynaecologist | Ninewells Hospital, Colombo |
| Dr. Poorna Weerasinghe | Dermatologist | DGH - Negombo |
| Dr. Heshani De Silva | Chest Physician | Nawalapitiya Base Hospital |
| Dr. Ajith Dissanayake | Cardiologist | Teaching Hospital Ragama |

Each is associated with Hanwella's clinic through `workLocation`; the affiliated hospital remains a separate organization. They remain excluded from `/doctors`. No qualifications, photographs, fees, schedules, ratings or professional histories were invented.

## 7. Local SEO and NAP

The main site's existing name, address (`No.63, Colombo Road, Avissawella`), phone numbers, email and map coordinates were retained. Hanwella retains `93/4/1, Main Street, Hanwella`, `036 225 0550` and `077 143 9944`. The two entities have distinct production identifiers and a parentOrganization relationship. Locality was added to Hanwella's PostalAddress.

The Facebook URL already shown in the footer is now referenced by the hospital's `sameAs`. No Instagram profile was invented. Map embeds and all phone/WhatsApp destinations were preserved.

Unresolved NAP/content details: TopBar uses `info@gomezhospital.lk` while site/contact/footer use `gomezhospital@gmail.com`; Hanwella laboratory hours conflict (6 AM–9 PM versus 7 AM–8 PM); the collection-center Hanwella address has `93/4/1/1` and a different phone, so it must not be assumed to be the same operation. Existing mojibake in Hanwella hours/dash text also needs a separately approved data correction. No conflicting hours were added to branch schema.

## 8. Structured data

Retained Hospital, WebSite, BreadcrumbList, Person, ItemList, Service and supporting organization/address/contact/geo entities. Added WebPage/AboutPage/ContactPage entities, Hanwella's 31-person list and nine package Service entities. Persons use stable source-derived fragment identifiers. For Hanwella entries that only give a town or a dash, no fictional hospital affiliation was generated; full supplied hospital names are represented for the four relocated doctors.

Removed blanket hospital openingHoursSpecification, the unsupported `$$` price category and the schema-only postal code absent from shared business data. Department/emergency claims still visible on the site were not altered. Removed indiscriminate degree categorization of profile credential strings.

Individual people remain Person entities. Physician is also associated with medical practices/organizations in Schema.org; no practice address or business attributes were invented for individuals. Source vocabulary reviewed: [Person](https://schema.org/Person), [Physician](https://schema.org/Physician).

Validation: parsed rendered JSON-LD for every canonical page and verified the doctor/branch entity relationships. An additional check against the official current Schema.org vocabulary passed for 201 rendered script payloads (including generated error-page output), 15 distinct types and 33 distinct properties. Evidence: `docs/seo-schema-validation.json`. This checks syntax and recognized vocabulary; it is not a complete domain/range validator or Google's Rich Results Test. No fake ratings, FAQ, JobPosting or Event eligibility claims were introduced.

Valid Schema.org markup and Google's supported rich-result eligibility are different. A Person/Service/MedicalClinic graph does not by itself create a special doctor search result, and even eligible markup does not guarantee display. [Google structured-data guidance](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

## 9. Sitemap and robots.txt

The existing sitemap dynamically includes the 52 unique canonical public routes from local doctor, package and branch data. All return 200. It excludes query strings, fragments, redirects, 404s and internal/framework endpoints. No reliable content-change timestamps exist, so no fabricated `lastmod` was added. The eight collection centers share their existing directory page; no new thin center pages were created.

Robots remains `User-Agent: *`, `Allow: /`, with the production sitemap and host. CSS/JS resources remain crawlable. Existing AI crawler permissions are unchanged. Live production robots and sitemap both returned 200; their current deployed data can differ from this un-deployed local build.

Endpoints: https://gomezhospital.com/sitemap.xml and https://gomezhospital.com/robots.txt. Sitemap inclusion is discovery assistance, not a guarantee of indexing. [Sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## 10. Canonicalization, search indexability and redirects

All public pages retain one HTTPS production canonical, unique metadata, normalized trailing slashes and clean social URLs. `/doctors?q=...` and nonempty `specialty` variants receive `X-Robots-Tag: noindex, follow` through Next.js query-matched response headers; `/doctors` remains indexable. Empty filters serve the full directory and canonicalize to `/doctors`. No query values are inserted into metadata. The more restrictive response noindex directive applies to query pages even though the inherited generic robots meta allows indexing. Crawling remains allowed so crawlers can see the directive. [Noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

Former doctor paths for Rashanthi/Rashanthie Perera, Poorna Weerasinghe, Heshani De Silva and Ajith Dissanayake now permanently redirect directly to `/branches/hanwella#visiting-specialists`, without a chain through a removed profile. The three valid legacy slug corrections remain. Removed the stale Sanjaya redirect because neither its destination nor a matching source doctor record exists; no identity or substitute destination was guessed. Those nonexistent URLs continue to be missing pages rather than valid content being removed.

Eight redirects were checked for 308 and live destinations, and the Hanwella anchor exists. Invalid branch/package/service/doctor URLs and `/branches` return genuine 404 responses with noindex. Live HTTP and `www` each returned 308 to https://gomezhospital.com/.

## 11. Internal links and architecture

All 86 unique rendered internal link destinations, including service anchors and doctor filters, pass route/target validation. Existing doctor profiles link back to the directory, specialty filter, services and contact; homepage sections and navigation already link the important destinations. Breadcrumb schema is consistent across non-home public pages. No navigation redesign or artificial cross-link network was added. Relocated profile redirects provide a direct path to the appropriate branch content.

## 12. Image and social SEO

Existing approved images, photographs, icon placeholders, alternate text and brand colors were preserved. All rendered images have alt attributes and referenced local image files exist. File-based favicon, icon and Apple icon routes return 200. No real image was replaced, generated or destructively recompressed.

The header logo now declares its actual responsive display sizes (150px/220px) instead of asking optimization to size it from its 3776px intrinsic width. Hanwella's image sizes are capped to the existing content container. Existing aspect-ratio wrappers, explicit dimensions, lazy loading and critical image priorities remain. Social metadata retains page titles/descriptions, absolute production images, alt text, `summary_large_image` and the existing smaller Hanwella JPEG.

Several source PNGs exceed 6 MB and the largest exceeds 8 MB. Next.js optimization remains in place. Final cleanup inspected the 12 largest files, recording format, dimensions, alpha and direct application references in `docs/seo-image-review.json`; nine have no direct source reference, which does not prove their public URLs are unused externally. None were deleted or rewritten. Social metadata rendering was checked locally; external preview caches were not refreshed.

In-memory non-palette PNG trials preserved decoded pixels, raw geometry/channels and ICC profiles for these referenced source images. Two smaller aggressive candidates changed pixels and were rejected. No quality setting, crop, image source or source file changed.

| Referenced source | Current bytes | Pixel-identical candidate bytes | Potential source saving |
| --- | ---: | ---: | ---: |
| `Gomez-Hospital-Hanwella2.png` | 6,322,332 | 5,714,547 | 607,785 (~9.6%) |
| `about_us_img.png` | 4,902,493 | 4,744,973 | 157,520 (~3.2%) |
| `about_us_4.png` | 4,269,842 | 3,996,619 | 273,223 (~6.4%) |

A future asset pass can apply lossless candidates after reviewing image-cache/deployment implications and rechecking pixels, orientation and profiles. Keep existing Next.js responsive delivery, crop, quality and lazy/priority behavior. These are source-storage opportunities, not measured loading-speed gains. The current PageSpeed retry still returned 429; `docs/seo-performance-review.json` contains the actual result with null scores. No Lighthouse runner was installed.

## 13. Performance and Core Web Vitals

Removed the unnecessary client boundary from the static homepage ServicesPreview component. Its CSS transitions, content and links remain; it now renders on the server. Removed the booking mount-state effect while adding dialog accessibility: the modal can only open from a hydrated event, so a second mount state was unnecessary. Existing fonts and animations were preserved.

Production builds initially failed under restricted font-download access, then passed with permitted network access using unchanged Google font configuration. No mock fonts, font substitutions or dependency installs were used.

The public PageSpeed API returned HTTP 429 (daily quota exhausted). A Lighthouse runner was not available; no dependencies were installed for it. No Lighthouse score or measured LCP/INP/CLS improvement is claimed. Field targets remain LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at the 75th percentile, to be monitored after deployment. [Web Vitals guidance](https://web.dev/articles/vitals).

Raw, uncompressed production HTML measurements below include RSC data and schema, not network transfer sizes or CWV measurements. Richer schema/server output increased HTML; the number of initial script references remained nine on each sampled page. A lower JavaScript transfer size has not been established.

| Route | Before HTML bytes | After HTML bytes | Script references before/after |
| --- | ---: | ---: | --- |
| `/` | 170,292 | 192,811 | 9 / 9 |
| `/doctors` | 192,170 | 196,666 | 9 / 9 |
| `/branches/hanwella` | 110,294 | 133,457 | 9 / 9 |

## 14. Mobile SEO and accessibility

All 52 public pages were opened at 1440px and 390px: 104 checks found no page overflow, one H1 per page and accessible names on checked main-content inputs/selects/textareas. Doctor grid widths/columns are unchanged at 1440px (three), 768px (two) and 390px (one). Initial unlabelled directory controls fell from two to zero.

Hanwella initially widened to 458px at a 390px viewport during the audit. Applying `min-w-0` to the existing specialist grid item produces a 375px body and a 342px local table container; the 441px table scrolls inside it. No table, card or component was replaced.

Added nonvisual search/contact field labels, table header scopes, logical event/promotion/footer/branch headings, keyboard visibility for the branch dropdown and `inert` on the closed mobile menu. The booking dialog now has a name, dialog semantics, focus entry, forward/reverse Tab wrapping, Escape close and focus restoration. Phone/WhatsApp destinations and booking content remain unchanged.

Browser tests confirmed the home search-to-directory flow, three directory name/specialty combinations, hospital search (21 matching existing affiliations), 11 Hanwella searches, modal focus behavior, desktop keyboard branch navigation and mobile menu open/close. No console errors were captured in the final checked production interactions. Actual phone calls, WhatsApp messages and contact form submissions were not performed.

Color review found existing accent text on white at approximately 3.68:1 and on accent-soft at 3.54:1, below 4.5:1 for ordinary small text. Muted-on-white is approximately 4.76:1 and primary-on-white 15.54:1. Brand/color changes were not made under the design-preservation constraint. This is not a full WCAG conformance certification or screen-reader audit.

## 15. Healthcare trust and content review

Preserved real source names, affiliations, credentials, addresses and appointment contacts, and kept medical content in crawlable HTML. Corrected the misleading structured classification of registration text as degrees. No medical reviewer, registration verification, treatment guarantee, certification, testimonial or review was invented.

Professional/owner review is still needed for supremacy language (including the user's preserved Hero wording), exact years/count claims, doctor availability/affiliations, package test/price currency, expired events and clinical service descriptions. Do not label any content medically reviewed without a real reviewer and review date. No privacy policy or terms page exists in the current routes; these require approved legal/business content before creating pages or links.

The initial audit found that `ContactForm` only toggled a success message locally without sending a request. Final cleanup removes that success state, disables submission, associates the visible unavailable notice with the form and removes the 24-hour reply promise and message-send invitation. Browser checks confirmed a disabled button, no success text and no URL/query submission after Enter using synthetic test text. A real backend remains unimplemented and requires the approval/configuration in section 26; no message delivery is claimed.

## 16. AI search and entity clarity

The crawlable doctor/branch text, connected hospital/website/page graph and accurate branch affiliations improve machine-readable clarity without speculative AI-only content. No hidden keywords, doorway pages, fabricated FAQs, AI ranking guarantees or crawler-policy changes were added. `llms.txt` is only a possible experiment, not a necessary ranking measure, and was not created. Google's normal search foundations remain applicable to its AI experiences. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## 17. Analytics, privacy and security

Retained the existing Vercel Analytics and Speed Insights integrations. A shared `beforeSend` hook removes all query parameters, fragments and URL credentials and drops malformed URLs. Four tests verify redaction without mutating the source event. This guards against transmitting doctor searches or form-related values in query strings through those integrations. [Vercel redaction guidance](https://vercel.com/docs/analytics/redacting-sensitive-data).

No GA4, GTM, ad pixels, new conversion events, tracking IDs or consent mechanism were added. No patient form data, health conditions, search queries or appointment details were added to analytics/schema. URL redaction is not a complete privacy audit: hosting logs, platform behavior, referrers and third-party map embeds require owner review. A privacy/consent decision is needed before expanding tracking.

If conversion tracking is later approved, use fixed event names for booking-modal open, phone link, WhatsApp link and directions link, with only coarse location/button context. Never include free text, search terms, patient identity, medical condition, doctor appointment details or form payloads; do not transmit destination strings containing personal data.

Repository inspection found no tracked environment/credential files or application administrative/patient routes. Existing `.env*` and build exclusions remain. This is not a penetration test or a claim that every image/file has been scanned for confidential data. Do not store patient data in `public` or include it in metadata.

Live HTTPS response has `Strict-Transport-Security: max-age=63072000`. CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and X-Frame-Options were not present in the checked homepage response. A hosting/security review should determine suitable policies and test maps/fonts/telemetry before enforcing them; no authentication/security architecture was changed.

## 18. Executed validation

| Check | Result |
| --- | --- |
| `npm run build` (permitted font network access) | PASS: compilation, TypeScript, static route generation |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | PASS |
| ESLint on every modified/new TS, TSX and MJS file | PASS; full-project lint now also passes |
| `npm run lint -- --max-warnings=0` | PASS: zero errors, zero warnings. Clinic icons now use LucideIcon; unused careers Pill import removed. |
| `node scripts/verify-seo-data.mjs` | PASS: records from all 10 data files and existing Hero edit preserved; 32 doctors, 31 branch specialists; 126 search checks; four specialty filter checks; four privacy checks |
| `node scripts/audit-seo.mjs http://localhost:3100 docs/seo-verification-results.json` | PASS: 52 pages, 86 internal links, 32 profiles, nine packages, eight redirects, metadata/schema/HTML/404/icon/robots checks |
| Current Schema.org vocabulary check | PASS: 201 script payloads, 15 types, 33 properties; scope limits in section 8 |
| Browser responsive matrix | PASS: 52 routes × two widths; additional 768px doctor grid check |
| Final browser search/contact/appointment checks | PASS: both hospital spellings return 21 affiliations; both ENT terms and filter find Thimali; four Hanwella affiliations preserved; contact send disabled/no success/Enter submission; appointment focus/Tab/Escape/restoration |
| `git diff --check` | PASS |
| Live robots/sitemap and preferred-domain redirects | PASS: 200 / 200 / 308 / 308 |
| PageSpeed/Lighthouse/real-user CWV | NOT MEASURED: API quota error; runner unavailable; no field account data |
| External Rich Results Test, Search Console, Bing, GBP | NOT COMPLETED: no authenticated account access/deployment |

The pre-existing audit script originally failed because it expected internal specialty identifiers such as `Pediatrician` rather than the visible `Paediatrician` label. It now validates the actual display helper and source records. The original failure was a test expectation defect, not a missing doctor. There was no other test command in package.json; the existing audit was extended and one focused data/privacy verification script was added.

## 19. Evidence files and modified files

- `docs/seo-baseline.json`: initial production HTML/script references, lint and directory layout baseline.
- `docs/seo-verification-results.json`: complete current per-page metadata and production route audit.
- `docs/seo-validation-summary.json`: executed checks, responsive measurements and limitations.
- `docs/seo-schema-validation.json`: official vocabulary check evidence.
- `scripts/audit-seo.mjs`: enhanced existing HTTP audit.
- `scripts/verify-seo-data.mjs`: source preservation, doctor search/filter and telemetry-redaction checks.

Appendix B lists the cumulative application/configuration/test changes. `Hero.tsx` remains a pre-existing user modification, preserved byte for byte. Dependencies, medical/business records, global CSS, prices, source photographs, sitemap and robots implementation remain unchanged. Final cleanup additionally changes `src/data/doctors.ts` (normalization only), `src/data/clinics.ts` (icon type only), `src/app/careers/page.tsx` (unused import only), the contact page/form guard and focused assertions in both verification scripts. Section 27 lists this cleanup's documentation/evidence files separately.

## 20. Remaining issues by priority

| Priority | Item | Required action / status |
| --- | --- | --- |
| High | Online contact delivery is unconfigured | False-success issue resolved with a disabled send action and notice. Owner must approve/validate a backend before enabling delivery, or approve release with online messages unavailable. |
| High | Awissawella/Avissawella and ENT/ENT Specialist display discrepancy | Search issue resolved without visible data changes. Confirm preferred displayed values before editing records. |
| High | Conflicting Hanwella hours and contact emails; source text encoding defects | Owner confirms canonical data and approves data corrections. No unverified hours were added to schema. |
| High | No published privacy/terms information; existing maps and telemetry | Obtain approved privacy/legal content and review consent and processing with the owner; do not fabricate compliance claims. |
| High | Medical content/affiliations/schedules and marketing claims need verification | Hospital review, genuine reviewer attribution and a factual maintenance process. |
| Medium | Existing small accent text contrast below ordinary-text target | Approve a targeted accessible color adjustment while preserving the brand. |
| Medium | July/August 2026 event content is past and some weekday labels are inconsistent | Owner confirms archive/update wording and real replacement dates. No Event schema was added. |
| Medium | Existing 40/40+ specialist and 30/35+ years claims differ from current directory/history wording | Confirm institution-wide counts/history; do not infer totals by combining branch records with possible shared consultants. |
| Medium | Hosting security headers and third-party privacy review | Security/hosting owner assesses policies without breaking maps/fonts/booking. |
| Medium | CWV and external structured-data/indexing checks missing | Run after approved deployment with account/tool access and retain evidence. |
| Low | Very large source images, generic profile boilerplate and incomplete clinic names | Review original assets and supply verified professional details; do not invent unique filler. |
| Low | Historical SEO report is stale | Use this report and current JSON evidence; retain historical file for context. |

## 21. External account actions and Search Console

No account verification token was found or invented. Do not remove an existing DNS verification record merely because none is present in source. An authorized owner should add/choose the `gomezhospital.com` Domain property, use the actual DNS TXT value supplied by Search Console, and retain other owners' verification records. An existing owner can instead grant appropriate access. [Ownership verification instructions](https://support.google.com/webmasters/answer/9008080).

After approved deployment, submit `https://gomezhospital.com/sitemap.xml` in Sitemaps. Use URL Inspection for `/`, `/doctors`, the three existing doctor profiles and `/branches/hanwella`; inspect rendered content, chosen canonical and indexability. Request indexing for eligible changed canonical pages where the account permits it. Reinspect former doctor URLs to confirm the direct branch redirect; do not request search/filter variants for indexing. Monitor Page Indexing, crawl/404 issues, Search Performance, Core Web Vitals and applicable enhancement reports. Submission and eligibility do not prove indexing.

For Bing Webmaster Tools, an authorized owner should add the production site using a verification method actually offered in that account (or an authorized existing Search Console import), then submit the same sitemap and review URL Inspection, crawl errors and performance. The Bing help endpoint was not accessible during research; account UI options must be confirmed rather than assumed. No automatic IndexNow integration was added.

## 22. Google Business Profile recommendations

These are recommendations, not edits. Use the real-world signed business name; do not add keyword strings to names or invent branch services. Confirm categories available in the local GBP interface and choose the most specific truthful category. [Business representation guidelines](https://support.google.com/business/answer/3038177).

| Location | Proposed primary category to verify | Possible truthful secondary categories to verify | Website and appointment destination |
| --- | --- | --- | --- |
| Gomez Hospital, Avissawella | Hospital / Private hospital, whichever accurately matches the licensed operation and available category | Medical laboratory, pharmacy or diagnostic center only where eligible and actually operated | Website `/`; appointments `/doctors` or `/contact` |
| Gomez Channel & Medical Center Hanwella | Medical center / Medical clinic, matching its actual operation | Diagnostic center, medical laboratory or pharmacy only after confirming eligibility/services | Website and appointment information `/branches/hanwella` (do not send branch appointments to an unrelated main-hospital doctor listing) |
| Existing sample collection locations | Medical laboratory or an appropriate sample collection category if the operation is independently eligible | Only categories supported by the actual collection service | Existing `/collecting-centers` directory until verified location pages are explicitly approved |

For each eligible profile: verify the exact signed name, street/unit, local phone, staffed public hours, appointment process and map pin; distinguish emergency/OPD/lab/pharmacy hours. Use a factual description based on that location's supplied services. Upload authentic exterior, entrance, reception and approved department photographs, avoiding identifiable patient data. Keep NAP consistent with the approved site data. Respond to reviews neutrally without acknowledging patient identity, treatment or medical details; never fabricate or purchase reviews. Audit duplicate listings before creating any new profile. No GBP changes or review responses were made.

## 23. Future content and measurement opportunities

Collect verified full clinic/professional names, current schedules, credential categories, branch hours, package validity, approved photographs and actual emergency availability. Use them to improve existing pages first. Consider genuinely useful FAQs or service explanations only with medically reviewed content and explicit approval for new pages. Do not manufacture hundreds of doctor/location pages or translate boilerplate solely to target keywords. A future Sinhala URL strategy needs equivalent reviewed content and a real language-routing plan before `hreflang`.

Once authorized analytics/Search Console access exists, establish a baseline for local branded queries, appropriate service/doctor queries, appointment contact actions, branch visibility and real-user CWV. Avoid capturing healthcare searches or appointment details in events. No traffic, ranking or AI citation increase can be inferred from these local tests.

## 24. Post-deployment checklist

- [ ] Obtain explicit deployment approval; this task has not committed, pushed or deployed anything.
- [ ] Rebuild in production with Google font network access and run the audit against the deployed origin.
- [ ] Verify all 52 current canonical routes and ensure the four relocated doctors remain only in Hanwella's specialist list.
- [ ] Confirm `noindex` headers on nonempty doctor query/filter URLs, and indexable clean directory/profile/branch routes.
- [ ] Confirm direct legacy doctor redirects, the Hanwella anchor, real 404s and preferred-domain HTTPS redirects.
- [ ] Check social previews using the relevant platform tools; allow for caches.
- [ ] Run Schema Markup Validator and Google's Rich Results Test on representative deployed URLs; document supported result types separately from valid vocabulary.
- [ ] Complete authorized Search Console/Bing verification and sitemap actions; inspect indexing rather than claiming it.
- [ ] Run mobile Lighthouse/PageSpeed when quota/tools permit, and inspect field CWV after sufficient real-user data.
- [ ] Verify telemetry payload redaction in the actual hosting environment without using real patient data.
- [ ] Review the critical/high owner-confirmation items above before relying on the contact flow or publishing unverified claims.

## 25. Reproduction commands

```powershell
npm run build
npm run start -- --port 3100
# In a second shell:
node scripts/audit-seo.mjs http://localhost:3100 docs/seo-verification-results.json
node scripts/verify-seo-data.mjs
node node_modules/typescript/bin/tsc --noEmit --incremental false
npm run lint
git diff --check
```

The data-preservation script compares medical data to HEAD and the Hero to its task-start hash; update the preservation baseline deliberately only after an authorized future data edit. Production builds require access to existing Google Fonts. Browser checks were performed through the browser tools and are summarized in the evidence JSON; they are not an installed browser-test suite.

## 26. Contact delivery options requiring owner approval

### Current safe interim behavior — completed

The form fields/layout remain, but the send control is disabled and clearly labelled unavailable. A visible notice states that the form does not send messages, directs visitors to existing phone details and discourages entering medical information. The submit handler prevents default navigation; no API, mailto payload, storage, credentials, patient telemetry or external service was introduced. Local test text stayed on `/contact` after Enter, and no success state exists. Existing phone and WhatsApp appointment controls continue to work; no actual call or message was sent during validation.

### Option A: release with online messages unavailable

Recommended interim option until transport and privacy decisions are verified. Owner approves the explicit limitation and confirms which existing contact phone is staffed for general enquiries. No credentials or backend are required. This does not constitute an operational online contact service.

### Option B: same-origin backend using hospital-controlled mail transport

Proposed implementation only; not built or enabled. An approved Next.js server endpoint could validate a minimal general enquiry and hand it to the hospital's existing approved SMTP system. Patient/clinical submissions need a separately approved secure channel rather than assuming ordinary email is suitable.

Required owner-provided decisions/configuration:

- Confirm the recipient and responsible staff, routing, expected response process and whether this is strictly for general enquiries. Resolve the competing contact emails first; do not guess a recipient.
- Confirm allowed fields, data minimization, privacy notice/consent wording, retention/deletion, access controls, incident handling and any processor arrangements. Exclude uploads and clinical histories unless a separately reviewed channel supports them.
- Supply real server-only `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_FROM` and `CONTACT_TO` through the hosting secret store. No values are invented and no environment file was created. Never use `NEXT_PUBLIC_` for these secrets. If the approved transport uses managed identity instead of a password, use its actual authorization method.
- Verify TLS/outbound connectivity, sender domain ownership and the mail administrator's SPF/DKIM/DMARC configuration. Confirm hosting compatibility and a test recipient using synthetic, nonpatient data.
- Implement server-side length/type validation, fixed recipient/from headers, header-injection protection, origin/CSRF controls as appropriate, approved spam controls and durable abuse/rate limits. Do not log or send message bodies, names, phone numbers or form content to analytics.
- Define reliable acknowledgement, retries, failure handling, restricted operational logs and bounce monitoring. A mail server accepting a message is not proof that the recipient received it; any UI acknowledgement must describe the actual confirmed state rather than claiming delivery.
- Test validation rejection, timeout, transport failure, duplicate-submit prevention and staff receipt before enabling the form. Retain the unavailable guard when configuration is absent; never fall back to success.

This option needs explicit implementation approval and credentials supplied securely by the owner. The current task does not authorize creating this backend.

### Option C: an existing hospital-approved enquiry/ticketing service

Proposed only. Owner identifies the actual service/account and approves its processing/security terms, permitted data, storage region, retention, access, notification destination, privacy notice and consent requirements. Any service key remains server-side. The integration must use a confirmed receipt/failure state and undergo the same synthetic end-to-end tests. No provider, account, API key or external patient-data transmission has been selected or configured.

## 27. Owner-confirmation checklist and final cleanup evidence

Every checkbox below is **pending owner confirmation**; no conflicting business/medical value was guessed or changed. Appendix C lists all matching literal locations from the application source scan. `docs/seo-owner-confirmation.json` supplies their exact file/line/text records, including locations in currently unused components. Shared-value consumers are also noted below so a later approved correction reaches visible content and schema together.

- [ ] **General contact email:** confirm `info@gomezhospital.lk` in `src/components/TopBar.tsx:50,52` versus `gomezhospital@gmail.com` in `src/data/site.ts:11`. Shared email is consumed by `src/components/Footer.tsx:108–109`, `src/app/contact/page.tsx:51` and `src/app/layout.tsx:66`. Confirm whether both are valid and the correct default recipient; do not simply replace one globally.
- [ ] **Careers email:** separately confirm `gomezhospital.careers@gmail.com` in `src/app/careers/page.tsx:91,220`. A departmental mailbox is not automatically an error or a substitute contact-form destination.
- [ ] **Hanwella laboratory hours:** resolve `6:00 AM ΓÇô 9:00 PM` in `src/data/branches.ts:31` versus `7:00 AM – 8:00 PM` in `src/app/branches/[slug]/page.tsx:18`. Both are displayed by the branch page (hours list and services list). Confirm each department's actual staffed hours before updating visible data or adding hours schema.
- [ ] **Hanwella street/unit and operation identity:** confirm `93/4/1, Main Street, Hanwella` with phones `036 225 0550` / `077 143 9944` in `src/data/branches.ts:27–28` versus collection-center `93/4/1/1, Main Street, Hanwella` and `0742028743` in `src/data/centers.ts:30–31`. These may be separate units/operations. Consumers are the branch page/schema, homepage BranchesPreview and collecting-center directory; do not merge addresses, doctors or phones without confirmation.
- [ ] **Hospital spelling and specialty labels:** confirm the display preference for Avissawella Base Hospital versus the supplied Awissawella spelling, and ENT Specialist versus ENT. All 21 existing affiliations and all doctor names/specialties remain unchanged. Both spellings and ENT query variants now work in search, so display confirmation is independent of search functionality. Appendix C enumerates every affected affiliation literal.
- [ ] **Business names:** confirm when Gomez Hospital, Gomez Hospital Pvt Ltd, Gomez Private Hospital, Hanwella Medical Center and Gomez Channel & Medical Center Hanwella are appropriate legal/trading/affiliation names. Current variants are preserved; they are not automatically separate or duplicate businesses.
- [ ] **Encoding:** approve the actual intended text for the `ΓÇô` separator in `src/data/branches.ts:31` and `ΓÇö` affiliation value in `src/data/branches.ts:69`. The latter might mean an unavailable affiliation; do not invent a hospital. These are the two mojibake matches found in the source scan.
- [ ] **History and duration:** verify the 1986 establishment date (`src/data/site.ts:6`, About history and home About); clarify whether 30+, 35+, “Three Decades,” and “over 35 years” refer to different milestones or stale copy. Hero's existing 35-year edit remains byte-identical. Layout foundingDate and Footer “since” consume the shared establishment value.
- [ ] **Specialist counts and comparative claims:** verify 40/40+ claims in Hero, home About, QuickActions, Recognitions and TrustStrip against a dated institution-wide consultant count. The directory has 32 and Hanwella has 31, with possible shared consultants, so adding those counts would be misleading. Verify “pioneer,” “market leader,” “leading private” and “Regional Leader” statements in About/Hero/Recognitions. Appendix C includes all matched source lines; no claims were strengthened or removed.

### Completed cleanup files

Application changes in this final cleanup are limited to `src/data/clinics.ts`, `src/app/careers/page.tsx`, `src/data/doctors.ts`, `src/components/ContactForm.tsx` and `src/app/contact/page.tsx`. Both `scripts/audit-seo.mjs` and `scripts/verify-seo-data.mjs` have focused regression assertions. The prior SEO implementation remains in place; no other application/configuration files were changed by this cleanup.

Documentation/evidence updated: this report, `docs/seo-verification-results.json` and `docs/seo-validation-summary.json`. Added review evidence: `docs/seo-cleanup-start.json` (initial file hashes), `docs/seo-owner-confirmation.json`, `docs/seo-image-review.json`, `docs/seo-performance-review.json` and `docs/seo-cleanup-validation.json`. No dependencies or images were changed.

### Pending release and account requirements

- [ ] Owner approves the business/medical confirmations above or explicitly approves release retaining the documented values pending review.
- [ ] Owner approves an unavailable online-message channel for release, or separately approves a delivery implementation/configuration and validates it before enabling submission.
- [ ] Owner supplies approved privacy/terms content and decides consent/processing requirements for existing maps/telemetry and any future delivery service.
- [ ] Authorized Search Console/Bing owners verify the real production property, submit the sitemap and inspect important canonical URLs after approved deployment. No tokens or account claims were invented.
- [ ] Authorized GBP owner verifies signed names, exact NAP, hours, categories and branch identity. No profiles were edited.
- [ ] Deployment owner provides explicit approval, required font-download connectivity and hosting configuration. Then rerun HTTP/browser checks on the production origin, inspect redacted telemetry without patient data, check social previews/schema and measure performance when tools/quota permit.

Local lint/build/TypeScript/test readiness is complete. Business approval, online delivery capability, external account work, actual indexing and measured field CWV remain pending. The guarded website must not advertise working online message delivery until it exists.

## Appendix A. Verified page-by-page metadata

Every row has a single production canonical (full values in `seo-verification-results.json`), matching social URLs, unique description and one H1. Titles/descriptions already correct before this task were retained.

| Route | Rendered title | Meta description |
| --- | --- | --- |
| `/` | Gomez Hospital Avissawella \| Private Healthcare & Medical Services | Gomez Hospital in Avissawella provides private healthcare, specialist consultations, laboratory, pharmacy, emergency, diagnostic, inpatient and channeling services. |
| `/about` | About Gomez Hospital Avissawella \| Our History & Team | Learn about Gomez Hospital Avissawella, its history, leadership, medical team and commitment to quality healthcare in Seethawakapura. |
| `/services` | Medical Services in Avissawella \| Gomez Hospital | Explore Gomez Hospital services in Avissawella, including specialist channeling, emergency care, laboratory, pharmacy, diagnostics, surgery and inpatient care. |
| `/doctors` | Doctors in Avissawella \| Gomez Hospital Specialist Channeling | Find specialist doctors at Gomez Hospital Avissawella by name or specialty and book a channeling appointment for trusted medical care. |
| `/health-packages` | Health Checkup Packages in Avissawella \| Gomez Hospital | Compare Gomez Hospital health checkup packages for general wellness, cardiac health, diabetes monitoring and older adults in Avissawella. |
| `/promotion` | Healthcare Promotions & Discounts \| Gomez Hospital | View current Gomez Hospital promotions and discounts for laboratory, pharmacy and specialist channeling services in Avissawella. |
| `/event` | Health Events & Community Activities \| Gomez Hospital | Discover Gomez Hospital health camps, awareness sessions and community healthcare activities in and around Avissawella. |
| `/careers` | Careers at Gomez Hospital \| Healthcare Jobs in Avissawella | Explore healthcare career opportunities at Gomez Hospital Avissawella for clinical, laboratory, administrative and support professionals. |
| `/contact` | Contact Gomez Hospital Avissawella \| Phone, Email & Location | Contact Gomez Hospital in Avissawella for appointments, hospital services, pharmacy enquiries and 24/7 emergency or ambulance assistance. |
| `/collecting-centers` | Laboratory Sample Collection Centers \| Gomez Hospital | Find Gomez Hospital laboratory sample collection centers and contact numbers for convenient diagnostic testing services in Sri Lanka. |
| `/branches/hanwella` | Hanwella Medical Center & Doctor Channeling \| Gomez Hospital | Find visiting specialists and doctor channeling at Gomez Hospital's Hanwella Medical Center. View affiliated hospitals, services, contact numbers and location. |
| `/health-packages/a` | Package A – General Health Checkup \| Gomez Hospital | General Health Checkup at Gomez Hospital Avissawella. Comprehensive screening for all adults. View included tests and package details. |
| `/health-packages/b` | Package B – Smart Health Check \| Gomez Hospital | Smart Health Check at Gomez Hospital Avissawella. Essential checkup at an affordable price. View included tests and package details. |
| `/health-packages/c` | Package C – Elder Basic Package \| Gomez Hospital | Elder Basic Package at Gomez Hospital Avissawella. Adults over 50 — basic screening. View included tests and package details. |
| `/health-packages/d` | Package D – Elder Premium — Female \| Gomez Hospital | Elder Premium — Female at Gomez Hospital Avissawella. Premium screening for women over 50. View included tests and package details. |
| `/health-packages/e` | Package E – Elder Premium — Male \| Gomez Hospital | Elder Premium — Male at Gomez Hospital Avissawella. Premium screening for men over 50. View included tests and package details. |
| `/health-packages/f` | Package F – Cardiac Basic \| Gomez Hospital | Cardiac Basic at Gomez Hospital Avissawella. Basic heart health screening. View included tests and package details. |
| `/health-packages/g` | Package G – Cardiac Advance \| Gomez Hospital | Cardiac Advance at Gomez Hospital Avissawella. Comprehensive cardiac evaluation. View included tests and package details. |
| `/health-packages/h` | Package H – Diabetic Basic \| Gomez Hospital | Diabetic Basic at Gomez Hospital Avissawella. Essential diabetic monitoring. View included tests and package details. |
| `/health-packages/i` | Package I – Diabetic Premium \| Gomez Hospital | Diabetic Premium at Gomez Hospital Avissawella. Comprehensive diabetic evaluation. View included tests and package details. |
| `/doctors/sandamali-weerasinghe` | Dr. Sandamali Weerasinghe – Family Doctor \| Gomez Hospital | Consult with Dr. Sandamali Weerasinghe, specialist Family Doctor at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/jagath-dalpadadu` | Dr. Jagath Dalpadadu – Consultant Physician \| Gomez Hospital | Consult with Dr. Jagath Dalpadadu, specialist Consultant Physician at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/prasanna-liyanage` | Dr. Prasanna Liyanage – Paediatrician \| Gomez Hospital | Consult with Dr. Prasanna Liyanage, specialist Paediatrician at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/chinthaka-rajapaksha` | Dr. Chinthaka Rajapaksha – Paediatrician \| Gomez Hospital | Consult with Dr. Chinthaka Rajapaksha, specialist Paediatrician at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/pradeep-gunasekara` | Dr. Pradeep Gunasekara – Consultant Physician \| Gomez Hospital | Consult with Dr. Pradeep Gunasekara, specialist Consultant Physician at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/awp-manjula` | Dr. A.W.P. Manjula – Surgeon \| Gomez Hospital | Consult with Dr. A.W.P. Manjula, specialist Surgeon at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/shakthiraj` | Dr. Shakthiraj – Cardiologist \| Gomez Hospital | Consult with Dr. Shakthiraj, specialist Cardiologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/dhanushka-karunarathne` | Dr. Dhanushka Karunarathne – Rheumatologist \| Gomez Hospital | Consult with Dr. Dhanushka Karunarathne, specialist Rheumatologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/vg-abeywickrama` | Dr. V.G. Abeywickrama – Dermatologist \| Gomez Hospital | Consult with Dr. V.G. Abeywickrama, specialist Dermatologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/aruna-rajapaksha` | Dr. Aruna Rajapaksha – Radiologist (USS) \| Gomez Hospital | Consult with Dr. Aruna Rajapaksha, specialist Radiologist (USS) at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/jagath-kosgahakumbura` | Dr. Jagath Kosgahakumbura – Radiologist (USS) \| Gomez Hospital | Consult with Dr. Jagath Kosgahakumbura, specialist Radiologist (USS) at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/pradeepika-hettiarachchi` | Dr. Pradeepika Hettiarachchi – Psychiatrist \| Gomez Hospital | Consult with Dr. Pradeepika Hettiarachchi, specialist Psychiatrist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/buddhini-karunarathna` | Dr. Buddhini Karunarathna – Oncologist \| Gomez Hospital | Consult with Dr. Buddhini Karunarathna, specialist Oncologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/thusitha-gunasekara` | Dr. Thusitha Gunasekara – Ophthalmologist \| Gomez Hospital | Consult with Dr. Thusitha Gunasekara, specialist Ophthalmologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/thimali-kiriella` | Dr. Thimali Kiriella – ENT Specialist \| Gomez Hospital | Consult with Dr. Thimali Kiriella, specialist ENT Specialist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/kanishka-samarasinghe` | Dr. Kanishka Samarasinghe – Orthodontist \| Gomez Hospital | Consult with Dr. Kanishka Samarasinghe, specialist Orthodontist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/sampath-marasinghe` | Dr. Sampath Marasinghe – Orthopaedic \| Gomez Hospital | Consult with Dr. Sampath Marasinghe, specialist Orthopaedic at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/harsha-jayasundara` | Dr. Harsha Jayasundara – Facio-maxillary Surgeon \| Gomez Hospital | Consult with Dr. Harsha Jayasundara, specialist Facio-maxillary Surgeon at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/madushankha-rathnayake` | Dr. Madushankha Rathnayake – Chest Physician \| Gomez Hospital | Consult with Dr. Madushankha Rathnayake, specialist Chest Physician at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/tharaka-s-nanayakkara` | Dr. Tharaka S. Nanayakkara – VOG \| Gomez Hospital | Consult with Dr. Tharaka S. Nanayakkara, specialist VOG at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/sajith-bandara` | Dr. Sajith Bandara – VOG \| Gomez Hospital | Consult with Dr. Sajith Bandara, specialist VOG at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/priyantha-weerasinghe` | Dr. Priyantha Weerasinghe – Venereologist \| Gomez Hospital | Consult with Dr. Priyantha Weerasinghe, specialist Venereologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/sampath-withanawasam` | Dr. Sampath Withanawasam – Cardiologist \| Gomez Hospital | Consult with Dr. Sampath Withanawasam, specialist Cardiologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/srilal-liyanarachchi` | Dr. Srilal Liyanarachchi – Cardiologist \| Gomez Hospital | Consult with Dr. Srilal Liyanarachchi, specialist Cardiologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/lilani-p-weerasekara` | Dr. Lilani P. Weerasekara – Rheumatologist \| Gomez Hospital | Consult with Dr. Lilani P. Weerasekara, specialist Rheumatologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/sanjaya-heiyanthuduwa` | Dr. Sanjaya Heiyanthuduwa – Nephrologist \| Gomez Hospital | Consult with Dr. Sanjaya Heiyanthuduwa, specialist Nephrologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/jalitha-thinna-arachchi` | Dr. Jalitha Thinna Arachchi – Nephrologist \| Gomez Hospital | Consult with Dr. Jalitha Thinna Arachchi, specialist Nephrologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/surath-munasinghe` | Dr. Surath Munasinghe – Neurosurgeon \| Gomez Hospital | Consult with Dr. Surath Munasinghe, specialist Neurosurgeon at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/t-thivakaran` | Dr. T. Thivakaran – Neurologist \| Gomez Hospital | Consult with Dr. T. Thivakaran, specialist Neurologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/rukshani-rupasingha` | Dr. Rukshani Rupasingha – Neurologist \| Gomez Hospital | Consult with Dr. Rukshani Rupasingha, specialist Neurologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/dasun-mathugamage` | Dr. Dasun Mathugamage – Ophthalmologist \| Gomez Hospital | Consult with Dr. Dasun Mathugamage, specialist Ophthalmologist at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |
| `/doctors/hilary-fernando` | Dr. Hilary Fernando – Urological Surgeon \| Gomez Hospital | Consult with Dr. Hilary Fernando, specialist Urological Surgeon at Gomez Hospital Avissawella. View consultation details and book channeling appointments. |

## Appendix B. Files changed by this SEO task

Cumulative SEO implementation and final cleanup files (existing changes preserved):

- `docs/SEO-AUDIT-REPORT.md`
- `docs/seo-baseline.json`
- `docs/seo-cleanup-start.json`
- `docs/seo-cleanup-validation.json`
- `docs/seo-image-review.json`
- `docs/seo-owner-confirmation.json`
- `docs/seo-performance-review.json`
- `docs/seo-schema-validation.json`
- `docs/seo-validation-summary.json`
- `docs/seo-verification-results.json`
- `next.config.ts`
- `scripts/audit-seo.mjs`
- `scripts/verify-seo-data.mjs`
- `src/app/about/page.tsx`
- `src/app/branches/[slug]/page.tsx`
- `src/app/careers/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/doctors/[slug]/page.tsx`
- `src/app/doctors/page.tsx`
- `src/app/health-packages/[id]/page.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/promotion/page.tsx`
- `src/components/BookingButton.tsx`
- `src/components/BranchDoctorTable.tsx`
- `src/components/ContactForm.tsx`
- `src/components/DoctorList.tsx`
- `src/components/EventCard.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/JsonLd.tsx`
- `src/components/PrivacyAnalytics.tsx`
- `src/components/PromotionGroups.tsx`
- `src/components/home/QuickActions.tsx`
- `src/components/home/ServicesPreview.tsx`
- `src/data/clinics.ts`
- `src/data/doctors.ts`
- `src/lib/analytics-privacy.ts`

Pre-existing Hero modification preserved, not authored by these tasks: `src/components/home/Hero.tsx`.

## Appendix C. Complete matched source-location inventory

Scope: all application source TS/TSX/CSS files, including unused components. These are review candidates, not automatically errors. Shared consumers are listed in section 27. No displayed business value has been corrected.

### emails

```text
src/app/careers/page.tsx:91: const careersEmail = "gomezhospital.careers@gmail.com";
src/app/careers/page.tsx:220: href="mailto:gomezhospital.careers@gmail.com?subject=Job%20Application%20-%20Gomez%20Hospital"
src/components/TopBar.tsx:50: <a href="mailto:info@gomezhospital.lk" className="hidden lg:flex items-center gap-1.5 text-white/60 hover:text-white/90 text-[13px] font-medium transition-colors">
src/components/TopBar.tsx:52: info@gomezhospital.lk
src/data/site.ts:11: email: "gomezhospital@gmail.com",
```

### hanwellaLaboratoryHours

```text
src/app/branches/[slug]/page.tsx:18: { name: "Laboratory Services", hours: "7:00 AM – 8:00 PM", icon: TestTubes },
src/data/branches.ts:31: { label: "Laboratory", value: "6:00 AM ΓÇô 9:00 PM" },
```

### hanwellaAddresses

```text
src/data/branches.ts:27: address: "93/4/1, Main Street, Hanwella",
src/data/centers.ts:30: address: ["93/4/1/1,", "Main Street,", "Hanwella."],
```

### hospitalAffiliationSpellings

```text
src/data/doctors.ts:68: hospital: "Gomez Private Hospital",
src/data/doctors.ts:78: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:84: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:90: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:96: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:102: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:108: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:114: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:120: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:126: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:132: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:138: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:145: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:152: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:158: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:165: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:171: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:177: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:183: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:189: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:195: hospital: "Avissawella Base Hospital",
src/data/doctors.ts:201: hospital: "Avissawella Base Hospital",
```

### hospitalBusinessNames

```text
src/app/about/page.tsx:61: description="Gomez Hospital Pvt Ltd is the leading private healthcare provider in Avissawella and Seethawakapura, delivering exceptional medical services for over 30 years."
src/app/branches/[slug]/page.tsx:67: ...(branch.slug === "hanwella" ? { alternateName: "Gomez Channel & Medical Center Hanwella" } : {}),
src/components/home/Hero.tsx:48: Gomez Hospital Pvt Ltd, in Avissawella, is the pioneer private hospital in Seethawakapura.
src/data/branches.ts:24: name: "Hanwella Medical Center",
src/data/site.ts:2: name: "Gomez Hospital",
```

### encoding

```text
src/data/branches.ts:31: { label: "Laboratory", value: "6:00 AM ΓÇô 9:00 PM" },
src/data/branches.ts:69: { specialty: "Counsellor", name: "Mr. Sisira Kumara", hospital: "ΓÇö" },
```

### historyAndCountClaims

```text
src/app/about/page.tsx:61: description="Gomez Hospital Pvt Ltd is the leading private healthcare provider in Avissawella and Seethawakapura, delivering exceptional medical services for over 30 years."
src/app/about/page.tsx:74: Founded in 1986 as a nursing home, Gomez Hospital was established by{" "}
src/app/about/page.tsx:82: now a recognized member of the Private Health Regulatory Council. As the pioneer
src/app/about/page.tsx:84: market leader, committed to offering high-quality, patient-centered care at optimal
src/app/about/page.tsx:109: To be the leading private healthcare provider in Seethawakapura, delivering
src/app/careers/page.tsx:87: { icon: Users2, title: "Supportive Team", desc: "Join a 30+ year legacy of teamwork." },
src/components/home/About.tsx:7: { icon: Award, title: "Trusted Legacy", desc: "30+ years serving our community" },
src/components/home/About.tsx:8: { icon: Users2, title: "Expert Team", desc: "40+ specialist consultants" },
src/components/home/About.tsx:46: Three Decades of <br />
src/components/home/About.tsx:52: Gomez Hospital is the leading private healthcare provider in Avissawella and
src/components/home/About.tsx:53: Seethawakapura. Founded in 1986, we are committed to high-quality, patient-centered
src/components/home/Hero.tsx:7: { value: "35+", label: "Years" },
src/components/home/Hero.tsx:8: { value: "40+", label: "Specialists" },
src/components/home/Hero.tsx:48: Gomez Hospital Pvt Ltd, in Avissawella, is the pioneer private hospital in Seethawakapura.
src/components/home/Hero.tsx:49: We are the undisputed market leader in the private healthcare sector in the region for over 35 years.
src/components/home/QuickActions.tsx:163: Find the right specialist from our team of 40+ consultant doctors.
src/components/home/Recognitions.tsx:16: title: "30+ Years",
src/components/home/Recognitions.tsx:21: title: "40 Specialists",
src/components/home/Recognitions.tsx:26: title: "Regional Leader",
src/components/home/TrustStrip.tsx:4: { icon: Stethoscope, title: "Expert Specialists", sub: "40+ consultants" },
src/data/site.ts:6: established: "1986",
```
