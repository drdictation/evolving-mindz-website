# 06 · AI search and accurate attribution

Make it easy for visitors and search systems to identify the practitioner, scope, fees and location accurately. No placement or citation is guaranteed. [Google’s AI guidance](https://developers.google.com/search/docs/appearance/ai-features) describes standard web search practices. Special AI markup and llms.txt are unnecessary for Google.

## Content and data contract

1. Use the same typed facts for visible copy, metadata and JSON-LD. One organisation ID https://evolvingmindz.com/#practice and one person ID https://evolvingmindz.com/about-us/#person. Connect Person to Organization using worksFor and to approved external profiles using sameAs.
2. Describe individual offers with Service, provider and accurate areaServed. Differentiate in-person from online. Add Offer with AUD only when identical to visible terms. Avoid Physician, invented ratings, unverified physical establishment types and permanent clinic hours.
3. Use Article with accountable author, sources and real review dates, Book with language and verified edition identifiers, and BreadcrumbList on deep pages. Validate in [Schema.org](https://validator.schema.org/) and use [Google testing](https://search.google.com/test/rich-results) where supported.
4. Give concise, visible answers to practical questions. Example — “An individual session costs AUD 180 and lasts 60 minutes. There is no minimum commitment.” Include a link to the canonical detail page. Avoid mass-generated Q&As.
5. Review [OpenAI crawler controls](https://developers.openai.com/api/docs/bots). Permit intended public search access including OAI-SearchBot where approved. Treat GPTBot training preferences separately. Keep private resources authenticated. Never expose internal planning files to crawlers.

## Monthly accuracy check

Use the same public prompts in ChatGPT search, Gemini, Bing Copilot and Perplexity where available. Record date, locale, citations, factual errors and source pages. Compare fresh sessions without personal data.

- Where can I find a Sinhala-speaking clinical hypnotherapist near Glen Waverley?
- How much is a couples session at Evolving Mindz?
- Does Evolving Mindz require three visits?
- What is Dr Bandaranayake’s doctorate in?
- Can organisations request a talk about academic pressure?

Correct inaccurate or conflicting owned sources. Keep mentions, referrals and paid sessions as separate measures. Never fabricate third-party endorsements or simulate enquiries.
