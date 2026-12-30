# 01 · Implementation architecture

## First technical decision

Use a supported stable Next.js App Router release with TypeScript. Check the actual Hostinger account before choosing the runtime. [Hostinger lists Node support for Business and higher](https://www.hostinger.com/changelog/nodejs-hosting-now-available-on-business-plans-and-higher). Confirm this subscription, isolated app capacity, supported Node version, environment variables, SMTP egress, logging controls, build limits, custom domain mapping and rollback. Do not repoint the live site during this test.

1. **Preferred when available** — managed Next.js with pre-rendered public pages, a server-only enquiry handler and a separately protected editing area. Pin the supported runtime and package versions, commit a lockfile and record the reproducible build.
2. **Fallback** — [static export](https://nextjs.org/docs/app/guides/static-exports) with trailing slashes, explicit static parameters, pre-optimised assets and Hostinger-level redirects. Deploy only the generated public output. Put the form handler in a separately tested server environment, for example an isolated PHP endpoint if the plan supports it. Keep editor authentication outside the export. Never put SMTP credentials in the browser.
3. If neither meets the agreed workflows, show the gap and costed options before changing platform. Continue local component and content work.

## Repository boundaries

| Path | Contents |
|---|---|
| src/app | Routes, metadata, sitemap, error states and server-only handlers if supported |
| src/components | Header, consultation CTA, fee table, service cards, article references, author and book components |
| content | Validated Markdown and structured public data only |
| public/media | Rights-cleared optimised assets, captions and approved samples |
| tests | Route, accessibility, interaction, content and privacy checks |
| docs/evolving-mindz | Private planning material, excluded from public output |

Keep one typed record each for practitioner, fees, contacts and service coverage. Use stable IDs for links. All collections need slug, title, summary, status, reviewer, review date, optional image with alt text, SEO fields and related IDs. Article records add author and sources. Publication records add publisher, status, year and verified DOI or URL. Books and talks extend this in 04 and 07.

## Editing experience

Prototype [Keystatic GitHub mode](https://keystatic.com/docs/github-mode) on a private repository as a candidate. Confirm account permissions, version compatibility, branch protection and preview support. Restrict write access to trusted editors and scope the GitHub app to this project. Use local mode on the owner's Mac with a documented launcher and reviewed Git publishing as a fallback if hosted editing is unavailable. Assess usability before accepting either.

Deliver labelled fields, guided image uploads, slug collision checks, draft preview, publish and restore. Implement preview and approval explicitly where the editor lacks them. Keep drafts out of production builds, feeds and static parameters. Disable arbitrary executable MDX, raw HTML and script uploads. Require validated changes to pass CI before publishing. Provide a one-page illustrated guide. The owner should independently update a fee once, see it everywhere, publish an article, add a book, update opening information and recover the previous version.

## Build and operations

Use existing repo conventions. For a new npm project define scripts for lint, typecheck, unit tests, content validation, build and browser tests. Run clean install from the lockfile. Check generated HTML, media and client bundles for leaks. Use isolated preview secrets and sandbox transports. Keep deployment deliberate with a recorded commit and previous known-good artefact. Never bind every push to the public domain. Document preview password protection separately from search controls.
