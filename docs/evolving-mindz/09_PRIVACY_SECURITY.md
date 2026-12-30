# 09 · Privacy, security and professional review

This is an implementation checklist. Before publication, the practitioner should review actual data flows and obtain appropriate Australian privacy and professional guidance where needed. Do not publish generic compliance claims.

## Review sources

- [OAIC health information](https://www.oaic.gov.au/privacy/your-privacy-rights/health-information/what-is-health-information) and [tracking pixel findings](https://www.oaic.gov.au/news/media-centre/privacy-commissioner-finds-privacy-breaches-in-third-party-tracking-pixel-investigation)
- [Victorian Health Records Act framework](https://www.health.vic.gov.au/legislation/health-records-act)
- [Victorian Health Complaints Commissioner](https://hcc.vic.gov.au/) and [general service code summary](https://hcc.vic.gov.au/sites/default/files/media-document/code_of_conduct_a4_summary_poster.pdf)

## Before collecting any details

Map each data type to purpose, recipient, region, retention, deletion, access and incident owner. Treat therapy enquiries as potentially sensitive even without a message. Review mailboxes, calendars, conferencing, hosting logs and overseas processing. Keep business enquiries, book orders and clinical records separate. Restrict clinical mailbox access to authorised people. Technical support does not imply access to clinical records.

Publish a reviewed privacy notice and short collection text at each form. Address purposes, providers, overseas disclosures where relevant, retention, access/correction and complaints. Publish current contact, complaints and code information as applicable. Explain cancellation terms, copyright, book delivery and purchase support. Do not invent a retention period for clinical records or treat a three-month website backup as a records policy.

Draft form text for review — “Please share only what we need to contact you. Leave out clinical histories and sensitive documents. This form is not monitored for emergencies.” Add current verified Australian emergency directions before release. Use separate consent for contact and any future marketing.

## Adolescents and professional boundaries

For ages 12–17, determine involvement individually based on maturity, capacity, consent, safety and circumstances. Have the practitioner document consent, confidentiality limits, guardian contact and safeguarding processes before accepting bookings. Do not automate decisions, disclose a young person’s enquiry to others or promise absolute confidentiality. Review online service scope, insurance and client location arrangements.

## Technical controls and acceptance

- MFA, least privilege, independent accounts, secret management and controlled backups. Exclude secrets, uploads, raw exports, private notes and databases from version control.
- HTTPS, restrictive content security policy tested against real integrations, anti-framing controls, no referrer to third-party destinations on sensitive journeys, secure cookies and no caching of personalised responses.
- Keep analytics, pixels, session replay, chat widgets and unnecessary embeds off clinical, contact and booking flows. Avoid message bodies, IP addresses where avoidable, symptoms, full URLs or form data in logs. Review processor logs too.
- Test with synthetic markers in preview. Check browser network, application logs, analytics and error reports for leaks. Expected recipients only. On unexpected collection, disable the integration, restrict access, inform the owner and follow the reviewed incident procedure.
- Verify restored backups privately. Protect preview by authentication and noindex. Exclude test mail delivery and live payments. Review dependencies and patch before release.
