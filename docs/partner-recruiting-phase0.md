# Transportation Partner Website Integration Plan

Date: 2026-12-03. Planning only. No recruiting page or portal is published by
this change. Committed website baseline:
`44719d6d4e0b09d31ed93c1bfc7b1c29b03bed27`.

## Preserve the freight website

The website is static HTML/CSS/JavaScript with Netlify Forms. Keep its existing
homepage, equipment presentation, quote validation and submission, confirmation,
responsive navigation, SEO and freight conversion tracking.

The `quote` form posts to Netlify and redirects to `/quote-confirmation/` only
after a successful response. Confirmation records the existing freight
`generate_lead` event without contact or shipment data. Its session marker is
not an application login or a transportation application database. Do not add a
second analytics loader or change freight events to recruiting events.

There is no application framework/package manifest or automated test workflow
in this assessed tree. The original local website worktree contains unrelated
user edits; this plan is prepared in a separate clean worktree.

## Recruiting addition after portal acceptance

Add a secondary Become a Partner navigation item, a footer entry and a proposed
`partners/index.html` page only when its approved secure application and login
destinations are operational. The page remains secondary to freight acquisition.

Content should explain the transportation relationship, equipment categories,
service areas, general qualifications, applicable onboarding steps, privacy and
FAQs. Avoid guarantees of work, earnings, employment or particular compensation.
Do not publish unapproved insurance limits or contract requirements.

Calls to action:

- Apply to Become a Partner.
- Existing Applicant or Partner? Sign In.

Both link to the same approved PUBBA OS identity/application infrastructure.
Do not create another applicant database, website Auth provider or Netlify form
for sensitive onboarding information. Tax documents, licenses, insurance files
and banking information do not belong in the quote form or marketing site.

Proposed application domains are not deployment instructions. Confirm ownership,
redirect allowlists, approved host/path and environment configuration before use.
This plan authorizes no domain purchase, DNS change or production publication.

## SEO, analytics and release safety

The recruiting page needs approved metadata, canonical URL, internal links,
mobile/accessibility checks and sitemap inclusion. Private application/portal
pages stay outside the public sitemap and use explicit indexing controls.
Noindex is not access control.

Recruiting CTA events must remain separate from freight leads. Application
completion is recorded only after authoritative application submission, without
names, contact data, document details or free-text application content in analytics.
Coordinate any cross-domain measurement only after privacy and domain approval.

Keep the website's restrictive camera policy; mobile document capture belongs
in the secure portal. Preview tests must not send live leads or messages. Do not
change Netlify Forms processing or existing production notifications as part of
recruiting setup.

Required regression checks include failed/successful quote POST, double-click
suppression, retained form values on failure, confirmation gating, event deduplication,
freight/recruiting analytics separation, metadata/sitemap and mobile navigation.
Use isolated synthetic fixtures, not real production submissions.

Current Netlify dashboard and delivery settings require a reconnected authorized
account to verify. Existing `QUOTE_AUTOMATION_SETUP.md` documents the intended
notification/analytics contract but does not replace a current dashboard check.

## Release gate

Complete PUBBA OS architecture approval and secure portal staging acceptance
before implementing/publishing live recruiting links. Use a reviewed feature PR
and Preview for website changes. A public page must not advertise a nonfunctional
portal. No website application code or production behavior changes in Phase 0.
