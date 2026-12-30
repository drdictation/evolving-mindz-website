# 12 · Release checklist

Create a private test record for each item with environment, commit, tester, date, expected and actual outcome, redacted evidence and pass, fail or blocked. This is a planned test suite. No item is pre-approved.

| Check | Pass condition |
|---|---|
| Build | Reproducible clean build, lint, types, content and link validation pass |
| Clinical accuracy | Five priorities, seven secondary offers, corrected credentials, no testimonials or unsupported claims |
| Fee consistency | Four paid rows plus free call agree across HTML, structured data and FAQs |
| Mobile journey | From home find panic support, $180 fee and free call on phone and desktop |
| Access | Keyboard, screen reader sample, zoom, contrast, focus, menu and validation checked |
| Browser coverage | Safari/iPhone, Android Chrome, macOS Safari, desktop Chrome and Edge, document any emulation |
| Calendar | No weekends, busy times, fourth daily call or slots under four hours away. Test 30-day limit, Melbourne daylight saving, reminder and cancellation |
| Mail | All six categories reach the test mailbox or controlled booking inbox. Invalid requests rejected. Reply works. No false success on timeout |
| Conference | Confirm licence and successful private 95-minute trial before enabling a provider |
| Store | Verify every visible edition, price, external destination, download and historic customer recovery |
| Editor | Owner creates draft, previews, publishes to test environment and reverses it without coding |
| Indexing | Canonical, title, robots, sitemap, raw HTML, schema and redirect tests on every inventory entry |
| Privacy | Synthetic data confined to approved destinations. No drafts, credentials, records or private documents in output |
| Operations | Restore rehearsal, SSL, mail DNS, deployment mapping and previous release verified |

## Decision record

Record exact release ID, outstanding noncritical items, owners, dates, rollback operator and written approval from Dr Bandaranayake. A missing video can be deferred. A privacy leak, untested rollback, nonfunctional booking or shop, wrong fee or unresolved critical content blocks launch. Delay if required.

## Launch window

1. Capture backups and freeze changes per 10. Reconcile orders. Confirm Chamara is available.
2. Switch only the approved web target. Ensure production is indexable and the preview remains private.
3. Immediately test homepage, phone link, form delivery with authorised test details, free booking, checkout destination, existing product link and canonical redirects. Verify external incoming and outgoing business mail.
4. Follow rollback criteria in 10 if necessary. After success submit the sitemap and record monitoring for 24 hours, 72 hours, one week and one month.
