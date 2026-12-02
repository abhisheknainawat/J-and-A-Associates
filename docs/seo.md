# Search visibility: what the site does, and what the firm must do

Goal: when someone in Indore searches for a lawyer, law firm or advocate (for example
"lawyer in Vijay Nagar", "divorce lawyer Indore", "criminal advocate Indore"), J and A
Associates should appear in Google's map results and organic results.

Nobody can guarantee a #1 position. Google ranks local results on three things:
**relevance** (does the page match the search), **distance** (how close the office is
to the searcher) and **prominence** (how well known and well referenced the firm is
online). The website covers relevance. The steps below cover the rest.

## Compliance limits (Bar Council of India, Rule 36)

- Never use "best", "top", "No. 1", "leading", "expert" or similar words, on the site
  or in any listing. They are superlatives that Rule 36 forbids, and Google treats
  them as keyword stuffing anyway.
- Never pay for reviews, offer anything for reviews, or ask clients to post reviews.
- Do not quote reviews, feedback or testimonials on the website or anywhere else:
  Rule 36 treats them as advertising. Website feedback is kept internal
  (see docs/client-feedback.md).
- Do not run paid search ads for the firm.
- Listings must state facts only: name, address, phone, areas of practice and hours.

## Already built into the site

- Every page has a factual, location-specific title and description
  (for example "Criminal Lawyers in Indore", "Contact · Law Office in Vijay Nagar, Indore").
- Structured data (schema.org JSON-LD) on every page:
  - `LegalService` for the firm, with address, phone, areas served (Vijay Nagar, Indore,
    Madhya Pradesh), practice areas and languages;
  - `WebSite`;
  - `Service` and `BreadcrumbList` on each practice page;
  - `Person` on each advocate's page;
  - `FAQPage` on the FAQ page.
- Canonical URLs, an XML sitemap with dates, `robots.txt`, a 1200×630 share image,
  app icons and a web manifest.
- 301 redirects from the old site's URLs (`public/_redirects`) so the domain keeps its
  search history.
- Fast static pages with compressed images, which Google rewards.

None of this works until the production site is live. Review builds are deliberately
marked `noindex`.

## What the firm must do (in order of impact)

1. **Google Business Profile.** This is the single biggest factor for "near me" and map
   results.
   - Claim or create it at business.google.com, using the firm's Google account.
   - Name: exactly the confirmed firm name, with no keywords added.
   - Primary category: **Law firm**. Secondary categories can include Criminal justice
     attorney, Divorce lawyer, Family law attorney, Property lawyer and Corporate
     lawyer, but only where the firm genuinely does that work.
   - Address: 5th Floor, Gravity Mall, Vijay Nagar, Indore 452010, written exactly as on
     the website. Put the pin precisely on the building.
   - Phone +91 74899 92968, website https://jandaassociates.in, and office hours.
   - Add real photos of the office, the entrance and the building.
   - Complete Google's verification (postcard, phone or video).
   - Then copy the pin's latitude and longitude into `geo` in `src/config/site.ts`, and
     the hours into `hours`, so the website and the profile match.
2. **Google Search Console.** Add the domain at search.google.com/search-console, verify
   it through a DNS TXT record, submit `https://jandaassociates.in/sitemap-index.xml`,
   and use "URL inspection → Request indexing" for the home page and the practice pages.
3. **Bing Webmaster Tools.** Import the property from Search Console and submit the same
   sitemap. Bing also supplies results to other search engines.
4. **Consistent name, address and phone everywhere.** Use the identical name, address and
   phone number on the firm's own LinkedIn and social pages and any Bar association
   directory. **Do not list the firm on JustDial, Sulekha, Quikr, IndiaMART or similar
   paid "find a lawyer" portals.** In P.N. Vignesh v. Bar Council (Madras High Court,
   3 July 2024) the court held that such listings amount to soliciting work under Rule 36
   and directed the Bar Councils to act against advocates using them; the Bar Council of
   India then told State Bar Councils to take disciplinary action and asked the portals
   to remove advocates' listings. If old listings exist, ask the portal to remove them.
5. **Reviews.** Clients may leave reviews on Google on their own. The firm may reply to
   them politely and factually. It must not solicit them, reward them or reproduce them.
6. **Legitimate links.** Bar association member lists, the Indore Bar directory, law
   college internship pages and genuine articles or talks by the advocates all build
   prominence. Do not buy links.
7. **Keep content current.** Confirm the pending facts (firm name, hours, courts, years
   of practice, advocates' particulars). Pages with real, specific detail outrank thin
   ones. A partner should review the procedure text on each practice page.

## Checking progress

- Search Console → Performance shows the queries the site appears for and its average
  position. Expect several weeks before anything moves after launch.
- The Google Business Profile → Performance tab shows map views, calls and direction
  requests.
- Test structured data at https://search.google.com/test/rich-results once the site is
  live.

## Before launch

- [ ] Firm name confirmed (`nameConfirmed: true`)
- [ ] Production build (`npm run build`) passes with no pending items
- [ ] `geo` and `hours` filled in `src/config/site.ts`
- [ ] Partner sign-off on all titles and descriptions
- [ ] Redirects tested against the old URLs
