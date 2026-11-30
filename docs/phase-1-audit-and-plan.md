# Phase 1 — Research, Audit & Plan

**Client:** J and A Associates (working title; name to be confirmed — see Q1)
**Location:** Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar, Indore, M.P. – 452010
**Prepared:** 30 November 2026
**Status:** Phase 1 deliverable for approval. No production code written; no deployment performed.

---

## 1. Executive summary

The current website (`jandaassociates.in`) is a purchased WordPress theme ("Advokat") with demo content still in place. It is fast to the eye but slow to the browser, and — more importantly — it contains several statements that are difficult to defend under the Bar Council of India Rules. The rebuild is therefore not a cosmetic refresh. It is a **content clean-up first, design second** project.

Five findings drive the plan:

1. **Legal exposure is the top risk, not design.** The site advertises a contingency fee ("Without win, we don't take any money"), calls itself the "best" in Indore, publishes testimonials, client names, success statistics and a "Free Consultation" offer. Each of these sits outside the information permitted by the 2008 BCI website proviso and, in the case of the fee statement, conflicts with Rule 20 of the BCI Rules.
2. **The site is not trustworthy at close range.** The contact page still shows a New York address, US phone numbers and a San Francisco map. Two "attorney" URLs resolve to the wrong person. The contact form is broken ("Error: Contact form not found"). The terms page references another firm's domain. These are the kind of defects that lose a serious client in ten seconds.
3. **The site is heavy and fragile.** 117 requests / 4.22 MB on the homepage, including 2.23 MB of JavaScript and 1.76 MB of CSS from a mix of plugins, remote theme assets and CDNs. The hero is JavaScript-gated; first-paint captures showed a blank above-the-fold area.
4. **There is no information architecture.** Eight practice areas are shown as non-clickable cards. There are no practice-area pages, no proper professional profiles, and no route from a specific legal need to the firm's relevant experience. Navigation is duplicated in the header and repeated in the footer.
5. **The opportunity is clear.** Indore's legal market is dominated by template sites making the same prohibited claims. A restrained, fast, accessible, fact-only site — with genuine practice-area pages and verified professional particulars — would be visibly different and defensible.

**Recommendation:** rebuild as a small, static, editorial site (Astro + hand-written CSS, no page builder, self-hosted fonts), publishing only BCI-schedule-aligned particulars, with a signed-off content register as the gate before build. Keep the existing site live on its current host until the replacement is approved and ready to switch.

**What is needed from you:** answers to the 14 questions in §10 — especially the firm's correct legal name, the enrolment particulars of each advocate, and a decision on testimonials, statistics and the "24/7" claim. Nothing in those categories should ship until confirmed.

---

## 2. Scope, method and limitations

### In scope (Phase 1)
- Review of the existing site: structure, content, performance, accessibility, SEO, trust signals.
- Review of the two client-supplied documents (`Current_Platform_Review.pdf`, `Improvements_and_Suggestions.pdf`).
- Indian legal-advertising compliance review (BCI Rules; Advocates Act; DPDP Act/Rules; related case law and enforcement signals).
- Verified-content inventory of the firm.
- Proposed sitemap, page-by-page IA and redirect plan.
- Design direction (identity, typography, colour, layout, motion, imagery, components).
- Competitor/gap analysis.
- Compliant WhatsApp automation architecture (proposal only).
- Phase 2 plan and approval gates.

### Out of scope (deliberately)
- Any AI feature: no RAG, chatbot, lawyer matching, case evaluation, document generation or automated legal advice. The `Improvements_and_Suggestions.pdf` proposals in these areas are rejected per your instruction and are not carried into this plan.
- Writing final legal copy (that follows content sign-off in Phase 2).
- Implementation, deployment, DNS or hosting changes.
- Independent legal opinion. This report is a compliance-oriented design review, not legal advice; the final content set should be reviewed by the firm's own counsel before publication.

### Method
- Crawled and text-extracted 22 live pages; captured headings, body copy, links and forms.
- Resource-weight audit of the homepage (request count, transfer size, script/style/image breakdown, third-party origins).
- Headless Chrome (desktop 1440 px, mobile 390 px) full-page captures; first-paint captures.
- Automated accessibility scan with axe-core (WCAG 2.0/2.1 A + AA rule sets).
- Manual review of navigation, keyboard path, forms and content.
- Primary-source legal research: BCI circular STBC(Cir.)7/2008 (Resolution 50/2008) including the Schedule; BCI Rules Part VI; Advocates Act s.35; reported decisions; BCI press release dated 17 March 2025; DPDP Rules, 2025 (notified 14 November 2025) and the accompanying PIB brief.
- Competitor review: 11 firm websites (5 national, 6 Indore).

### Limitations
- Google PageSpeed Insights API quota was exhausted and Lighthouse returned HTTP 403 in this environment, so Core Web Vitals field data could not be pulled. Performance findings are from the direct resource audit and lab captures.
- The live origin returned HTTP 403 to the first automated request (bot protection) while still serving content; some third-party behaviour may differ for real users.
- No access to the firm's hosting, analytics, Google Business Profile, WhatsApp account, or enrolment records.
- Fees, rankings and client relationships were not independently verifiable and are treated as unverified.

---

## 3. Verified firm inventory

Only the following has been confirmed from the live site and the supplied documents. **Everything else is unverified and must not be published until confirmed in writing.**

### 3.1 Firm
| Field | Value | Status |
|---|---|---|
| Public name | "J and A Associates" / "J & A Associates" | Confirmed on site; conflicts with brief's "Janda & Associates" — **Q1** |
| Address | Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar, Indore, M.P. – 452010 | Confirmed |
| Phone | +91-7489992968 | Confirmed |
| Email | info@jandaassociates.in; jandaassociates2023@gmail.com | Confirmed |
| Domain | jandaassociates.in | Confirmed |
| Hours | "24/7 Service" | **Unverified — Q8** |
| Founded | Not stated consistently | **Unverified** |

### 3.2 People
| Name | Published designation | Verified qualifications | Notes |
|---|---|---|---|
| Jayesh Dohriya | CEO & Founder | BALLB | Not stated as enrolled advocate. Currently presented under "Meet Our Attorney". |
| Akhil Singh Thakur | COO & Co-founder | Not published | Not an advocate designation. |
| Abhishek Parashar | Advocate (M.P. High Court) | Not published | Only person presented as an advocate. Enrolment number/date not published. |

**Compliance note:** presenting non-advocates under an "Attorneys" heading is misleading. The rebuild should separate **Advocates** (with enrolment particulars) from **Firm leadership** (role and qualification only, no legal-service claims). **Q2–Q4.**

### 3.3 Practice areas currently published
Criminal Law · Civil Law · Bankruptcy Law · Legal Advisory · Family Law · Commercial Law · Real Estate Law · Arbitration.
Non-litigation services listed include drafting and agreements, compliance, legal notices, e-stamp and registry, society registration, title search, property registration, consumer disputes, company/LLP registration, RFPs, MOUs, M&A/JV/PE, labour and corporate compliance, cyber/data protection, negotiation, pre-mediation, MSME/Udyam, trade licence, trademark and GST.

**Note:** this is a broad list. The rebuild should publish only areas the firm genuinely practises and can describe factually. A long menu with thin pages reads as lead generation, not information. **Q5.**

### 3.4 Existing properties and content assets
- 22 crawled pages, including `contact-2` (a duplicate contact page), `gallery1` (empty), `property-registration-services` (empty), `internship` and `internships` (duplicates; form broken), `attorney/riaz-hasan` and `attorney/istiac-hasan` (template slugs resolving to different people).
- Blog/shop/cart/checkout/my-account/sample-page and multiple home/team/blog demo variants indexed or reachable.
- Client names used in testimonials: Virtual Coworks, Multrix, Brainly, Native Technology (consent and accuracy unverified).

---

## 4. Existing-site audit

### 4.1 Platform and technical
| Item | Finding |
|---|---|
| CMS | WordPress + WPBakery/Visual Composer + Slider Revolution + Elementor-era theme stack ("Advokat" by RSTheme) |
| Theme assets | Loaded from `rstheme.com` (third-party origin outside the firm's control) |
| Libraries | jQuery, Bootstrap, Slider Revolution, Owl Carousel, Slick, DataTables (CDN), multiple icon-font sets |
| Render model | Hero and several sections depend on JavaScript; above-the-fold content was blank in first-paint captures |
| Forms | Contact form returns "Error: Contact form not found."; internship form broken |
| Contact page | Raw WPBakery shortcode markup rendered as visible text; New York address; US phone numbers; `infoname@gmail.com`; Google Map centred on San Francisco |
| Terms page | References `lexmaven.com` (another firm's domain) |
| Footer | "Importanat Links" typo; "Copyright Ac 2026"; duplicated link groups |
| Redirects/SEO | Numerous demo URLs still live; canonical tag present on home; no evidence of a curated redirect map |

### 4.2 Performance (homepage, measured)
| Metric | Value |
|---|---|
| Requests | 117 |
| Total transfer | **4.22 MB** |
| JavaScript | 2.23 MB across 52 script requests |
| CSS | 1.76 MB across 45 stylesheet requests |
| Images | 30 |
| Third-party origins | `rstheme.com`, `cdn.datatables.net`, Google Fonts/Map, social embeds |

For an informational brochure site, this is roughly **8–10× the necessary weight**. The cost is paid on Indian mobile connections, which is where most local searches begin.

### 4.3 Accessibility (axe-core, WCAG 2.0/2.1 A+AA)
| Rule | Impact | Nodes |
|---|---|---|
| `aria-required-children` | Critical | 1 |
| `color-contrast` | Serious | 3 |
| `link-name` | Serious | 18 |
| `nested-interactive` | Serious | 4 |

Manual findings: 10 of 30 images lack alt text; 36 of 82 links have no accessible name; duplicated navigation creates repeated tab stops; the skip link is present but the main landmark structure is weak; the mobile menu's focus handling was not reliable.

### 4.4 SEO and metadata
- No meta description.
- No Open Graph or Twitter card tags.
- No structured data (`schema.org`) of any kind.
- Title tag is acceptable ("J and A Associates – Law firm in Indore") but page titles elsewhere are template defaults ("Contact 2", "Attorney Single").
- Duplicate and thin pages dilute the site; demo pages compete with real pages.
- No content targeting specific practice areas, because practice-area pages do not exist.
- Copy is keyword-stuffed ("best advocates in indore", "best lawyers in indore") — an SEO tactic that is also a compliance problem.

### 4.5 Content and information architecture
- Homepage repeats the same hero tagline three times; "Our Expertise" and "Our Practice Areas" are two separate competing sections.
- Eight practice-area cards are **not links**; there is no destination.
- "Meet Our Attorney" shows three people, then repeats the same three cards.
- "Our Clients" mixes testimonials and a "Why Choose Us" block with unverifiable claims.
- Contact page is a demo page (`contact-2`), not the real contact page.
- No page answers the basic questions a serious client asks: who is the advocate, what is their enrolment, what work does the firm actually do in this area, where is the office, how does one make an appointment.
- Empty pages (Gallery, Property Registration) signal abandonment.

### 4.6 Trust and credibility
The site's credibility problem is not that it looks cheap — it looks like a purchased template, which is worse, because the defects are specific and checkable:
- wrong continent on the contact page;
- another firm's name in the terms;
- attorney links that open the wrong person;
- a broken form;
- statistics that contradict each other (15+ "expert attorneys" vs three people; "50+ cases closed" vs "30+ successful cases"; "110+ trusted clients" vs "102+" elsewhere);
- a stock hero that fails to render.

### 4.7 Severity-ranked issue register

**P0 — legal / reputational exposure (fix before anything ships)**
| # | Issue | Why it matters |
|---|---|---|
| 1 | "We fight for your right. Without win, we don't take any money." | Contingency fee. Conflicts with BCI Rules Part VI, Ch. II, Sec. II, Rule 20. |
| 2 | "best advocates in indore", "best lawyers in indore" | Comparative/superlative advertising; outside Rule 36 proviso. |
| 3 | Client testimonials with named companies | Solicitation by testimonial; client consent and accuracy unverified. |
| 4 | "Why Choose Us" claims | Comparative/promotional content outside permitted particulars. |
| 5 | "Free Consultation" CTAs and pop-up | Inducement; frames the site as a conversion funnel. |
| 6 | Statistics: 50+ cases, 15+ attorneys, 110+ clients, 30+ successful cases | False or unverifiable claims; the attorney count is demonstrably wrong. |
| 7 | "24/7 Service" | Unverified service claim in header, footer and contact block. |
| 8 | Contact page placeholder address/phones/email/map | Misleading; suggests the site is unattended. |
| 9 | Generic WordPress privacy policy | Not DPDP-compliant (no purpose, consent, retention, grievance, rights). |
| 10 | Terms referencing lexmaven.com | Third-party content; potential IP issue. |

**P1 — trust, usability and search (fix in the rebuild)**
| # | Issue |
|---|---|
| 11 | Hero is JavaScript-gated and blank on first paint |
| 12 | Raw shortcodes and demo content on the contact page |
| 13 | Attorney URL/name mismatch (`riaz-hasan`, `istiac-hasan`) |
| 14 | Practice cards not clickable; no practice-area pages |
| 15 | Broken contact and internship forms |
| 16 | Empty Gallery and Property Registration pages |
| 17 | Inconsistent statistics across pages |
| 18 | Duplicate navigation; typos ("Importanat", "Copyright Ac") |
| 19 | No meta description, Open Graph or structured data |
| 20 | 4.22 MB / 117 requests |

**P2 — polish and hygiene**
| # | Issue |
|---|---|
| 21 | Missing alt text; empty links; contrast; nested interactive elements |
| 22 | Demo and shop pages still reachable |
| 23 | No accessibility statement |
| 24 | Public email addresses exposed without obfuscation (spam exposure) |
| 25 | No analytics/cookie disclosure (or, if analytics exist, no consent mechanism) |

---

## 5. Legal and regulatory compliance review

> This section is a design and content-governance analysis. It is not a legal opinion. The final content set should be signed off by the firm's counsel.

### 5.1 The governing rule

**Advocates Act, 1961, s.35** — professional misconduct is punishable by the State Bar Council (reprimand, suspension, removal from the roll).

**BCI Rules, Part VI, Chapter II, Section IV, Rule 36** — an advocate shall not solicit work or advertise, directly or indirectly, whether by circulars, advertisements, touts, personal communications, interviews or other means. The rule also restrains the use of signboards and stationery that indicate association with organisations, specialisation, or a position of power.

**The 2008 website proviso** — inserted by Resolution No. 50/2008, circulated by STBC(Cir.) No. 7/2008 dated 30 April 2008, and approved by the Chief Justice of India under the proviso to s.49(1)(j) of the Advocates Act:

> "PROVIDED that this Rule will not stand in the way of advocates furnishing website information as prescribed in the Schedule under intimation to and as approved by the Bar Council of India. Any additional other input in the particulars than approved by the Bar Council of India will be deemed to be violation of Rule 36 and such advocates are liable to be proceeded with misconduct under Section 35 of the Advocates Act, 1961."

**The Schedule (permitted website particulars), verbatim scope:**
1. Name.
2. Address, telephone numbers, e-mail id.
3. (a) Enrolment number; (b) date of enrolment; (c) name of State Bar Council where originally enrolled; (d) name of State Bar Council on whose roll the name currently stands; (e) name of the Bar Association of which the advocate is a member.
4. Professional and academic qualifications.
5. Areas of practice (e.g. civil, criminal, taxation, labour).

Plus a **declaration** that the information given is true, signed by the advocate.

**What this means in practice:** the Schedule is a closed list of factual particulars. It does not include ratings, reviews, testimonials, client lists, success rates, case results, fee promotions, "why choose us" copy, awards, rankings, superlatives, or persuasive marketing. Anything additional is, on the face of the proviso, deemed a Rule 36 violation.

**Variables to note:** the proviso contemplates prior intimation to and approval by the BCI. In practice there is no smooth public workflow for that approval, and firms commonly publish schedule-aligned content with a disclaimer gate. That practice is widespread but not a safe harbour in itself. The defensible position is: **publish only what the Schedule permits, keep it factual, and obtain the firm's own legal sign-off.**

### 5.2 Enforcement climate (2024–2026)

- **P.N. Vignesh v. Chairman, Bar Council of India** (Madras High Court, 3 July 2024, 2024 SCC OnLine Mad 2770) concerned online platforms that rank, rate and generate legal leads. The court's reasoning treats ranking/rating/lead-generation as touting, not as protected information. Special leave petitions were filed; the BCI's position has not softened.
- **BCI press release dated 17 March 2025** — reported as cautioning advocates against soliciting work through social media and against using actors or influencers for promotion. Treat this as a clear signal that "it's just social media" is not a defence.
- **Direction of travel:** enforcement is moving from signboards to search results, review platforms and social video. A website that looks like a marketing funnel is exactly the artefact a complainant would screenshot.

### 5.3 Content-by-content disposition

| Current content | Disposition | Replacement approach |
|---|---|---|
| Firm name, address, phone, email | **Keep** | Factual; consistent across site and schema |
| Advocate names and designations | **Keep if verified** | Add enrolment number, date, State Bar Council, qualifications — or omit the profile |
| Non-advocate leadership | **Rewrite** | Move to "Firm leadership"; role + qualification only; no "attorney" label |
| Practice-area names | **Keep** | Reframe as "Areas of practice"; one page per area, factual scope only |
| "Welcome… best advocates in indore" | **Remove** | Neutral description of the firm, its office and its areas of practice |
| "15+ Expert Attorneys", "110+ Clients", "50+ Cases", "30+ Successful Cases" | **Remove** | No statistics unless independently verifiable and legally cleared; even then, not recommended |
| "We fight for your right. Without win, we don't take any money." | **Remove immediately** | No fee statements on the website at all |
| Testimonials and client names | **Remove** | No testimonials, reviews, ratings or client lists |
| "Why Choose Us" | **Remove** | Replace with factual "About the firm" / "How we work" (process, not claims) |
| "Free Consultation" | **Remove** | "Contact the office" / "Request an appointment" |
| "24/7 Service" | **Remove unless verified** | Publish actual office hours; after-hours Handling described factually if true |
| FAQ answers | **Rewrite** | Remove promises ("we'll provide an estimated timeline"), remove service promotion; keep procedural answers |
| "Our Clients" page | **Remove** | Delete; redirect |
| Gallery (empty) | **Remove** | Delete or replace with firm-supplied office photography, if available |
| Shop / cart / checkout / my-account / demo pages | **Remove** | 410 or redirect to home |
| Contact 2 placeholder page | **Remove** | Single real contact page |
| Generic privacy policy | **Replace** | DPDP-aligned policy (see §5.5) |
| Terms referencing lexmaven.com | **Replace** | Firm-specific terms |
| Disclaimer | **Rewrite** | BCI acknowledgement + no-advice + no-solicitation statement |
| Blog ("Insights") | **Do not launch** | Optional later, only with editorial review and a maintenance commitment |
| WhatsApp floating button | **Replace** | Inbound-only operational channel (§9); no proactive messaging |

### 5.4 Wording rules for the rebuild (copy deck guardrails)

**Never publish:**
- "best", "top", "leading", "No. 1", "renowned", "expert", "specialist", "trusted" as a self-description;
- success rates, win rates, amounts recovered, "cases won";
- testimonials, star ratings, review counts, client logos or names;
- awards, rankings, directory badges, "as featured in";
- fee offers, discounts, free consultations, "no win no fee", payment plans;
- urgency or scarcity ("limited slots", "book now");
- comparisons with other firms;
- guarantees or predictions of outcome;
- "24/7", "instant", "same-day" unless operationally true and approved;
- advice framed as answers to a user's specific situation.

**Safe to publish:**
- name, address, phone, email, office hours (if true);
- enrolment particulars, qualifications, Bar Association membership;
- areas of practice described in neutral scope terms ("Matrimonial matters before the Family Court, Indore" — factual jurisdiction, not a success claim);
- procedural information (what to bring to a first meeting, how appointments work, where the office is);
- general, clearly-labelled legal information that is not advice — used sparingly;
- the firm's approach to confidentiality and conflicts, stated as policy.

**Tone:** declarative, specific, unhurried. Describe what the firm does, not how good it is. The design carries the premium signal; the copy carries the facts.

### 5.5 Data protection (DPDP Act 2023 and DPDP Rules 2025)

**Status:** the DPDP Rules, 2025 were notified on **14 November 2025**, operationalising the Act. The Rules provide an eighteen-month phased compliance window (consent, notice and related obligations phasing in through 2026–2027). The firm should not wait for the deadline: the website will collect personal data from launch.

**The firm will be a Data Fiduciary** for enquiry-form and WhatsApp data. Requirements relevant to this build:

1. **Consent notice** — separate, plain-language, standalone notice at the point of collection: what is collected, why, for how long, who it is shared with, how to withdraw.
2. **Purpose limitation** — enquiry data used only to respond to that enquiry and manage the matter; never for marketing.
3. **Data minimisation** — ask only for name, contact, and a short description; do **not** ask users to upload case documents or describe sensitive matters in a web form.
4. **Retention** — defined periods (e.g. enquiries not converted: 12 months; matter records: per statutory/professional requirements), then deletion.
5. **Rights** — access, correction, erasure, nomination; respond within 90 days.
6. **Grievance contact** — a named person and contact channel, published on the privacy page.
7. **Security** — TLS, least-privilege access, no data in URL parameters, no personal data in analytics events.
8. **Breach notification** — internal procedure and timelines.
9. **Processors** — hosting, email and WhatsApp providers need appropriate terms; note international processing if applicable.
10. **Children** — the site is not directed at children; do not knowingly collect their data.

**Practical build decisions:** no advertising pixels, no remarketing tags, no session recording, no third-party chat widget. Use privacy-friendly, cookie-less analytics (e.g. server-side aggregate counts) so that a cookie banner is not required; if any non-essential cookie is introduced, add a genuine consent mechanism.

### 5.6 Other considerations

- **Copyright:** replace all theme/demo imagery and any copy lifted from the template or other firms; the current terms page already points to another firm's site.
- **Trade marks:** the firm's name and logo should be cleared for use; no third-party logos (client names) without written consent.
- **Consumer Protection Act 2019 / 2020 e-commerce rules:** not central to a professional firm site, but misleading claims are equally actionable there.
- **IT Act / intermediary rules:** not applicable if the site hosts no user-generated content; keep comments disabled.
- **Accessibility:** while not a statutory mandate for private firms in the same way as for public bodies, WCAG 2.2 AA is the professional standard and is treated as a build requirement.
- **Google Business Profile and review platforms:** a separate compliance surface. If the firm maintains a profile, keep it factual (name, address, hours, website) and do not solicit or display reviews on the website.

---

## 6. Proposed sitemap and information architecture

### 6.1 Principles
1. **Facts, then navigation.** A visitor should be able to confirm who the firm is, where it is, and what it does within one screen.
2. **One page per real practice area.** No page exists to capture a keyword; each page exists because the firm does that work.
3. **No funnel language.** No "Get a free case review", "Talk to a lawyer now", "Submit your case".
4. **Shallow, stable URLs.** Maximum two levels below root; old URLs redirected.
5. **Legal pages are first-class**, linked in the footer and in the header where appropriate.

### 6.2 Sitemap

```
/
├── /about/                       The firm: who, where, how it works
├── /people/                      Index of advocates and leadership
│   ├── /people/abhishek-parashar/
│   ├── /people/jayesh-dohriya/          (leadership, if confirmed)
│   └── /people/akhil-singh-thakur/      (leadership, if confirmed)
├── /practice-areas/              Index
│   ├── /practice-areas/civil-and-property-litigation/
│   ├── /practice-areas/criminal-law/
│   ├── /practice-areas/family-and-matrimonial/
│   ├── /practice-areas/corporate-and-commercial/
│   ├── /practice-areas/insolvency-and-bankruptcy/
│   ├── /practice-areas/arbitration/
│   ├── /practice-areas/regulatory-and-compliance/
│   └── /practice-areas/documentation-and-registration/
├── /careers/                     Internships and positions (real process)
├── /faq/                         Procedural questions only
├── /contact/                     Address, hours, map, phone, email, form
└── /legal/
    ├── /legal/disclaimer/
    ├── /legal/privacy/
    ├── /legal/terms/
    └── /legal/accessibility/
```

**Deliberately excluded at launch:** Insights/Blog, Gallery, "Our Clients", Case Results, Fees, Team variants, shop/cart/checkout, duplicate home pages, `contact-2`.

**Conditional:** an "Insights" section may be added later only if (a) the firm commits to maintaining it, (b) every article is reviewed by an advocate, and (c) it is informational rather than advice. It is not part of Phase 2–4.

### 6.3 Page-by-page IA

#### Home `/`
Purpose: confirm identity, location and competence; route to the right area.
1. **Header** — wordmark, primary nav (The Firm · People · Practice Areas · Contact), phone (as text, not a CTA banner).
2. **Hero** — firm name, one factual line ("A law practice in Indore, Madhya Pradesh."), office address, and a single quiet link to Contact. No stock gavel, no "Welcome to…".
3. **The firm** — 60–90 words: what the firm is, where it sits, how it works. No adjectives of quality.
4. **Areas of practice** — 8 ruled rows (not cards), each linking to a page. Hover reveals a one-line scope.
5. **People** — 3 restrained portraits/initials, name + role + enrolment (advocates) or role (leadership). Link to profiles.
6. **Office** — address, hours, map (static image with a link to Google Maps; no embedded iframe), phone, email.
7. **Contact strip** — "To make an appointment, call the office or write to…" with the form link.
8. **Footer** — nav, legal links, declaration line, copyright.
*Approx. 500–650 words. No stats, no testimonials, no carousel.*

#### About `/about/`
Purpose: institutional information.
1. Page hero with section numbering.
2. The firm — history (only verified), structure, location.
3. How the firm works — first meeting, conflict checks, confidentiality, communication, fees *described as a process* (no amounts, no "no win no fee").
4. Offices and hours.
5. Leadership and advocates — link to `/people/`.
*No mission-statements with superlatives; no "why choose us".*

#### People index `/people/`
- **Advocates** section: name, designation, enrolment number/date/State Bar Council, qualifications, areas of practice, Bar Association.
- **Firm leadership** section: name, role, qualifications; explicitly not described as advocates unless enrolled.
- Each profile page follows the Schedule fields plus a short factual biography (education, courts, areas). No "successfully handled 500 cases".

#### Practice-area pages (8)
Shared template:
1. Breadcrumb + area name.
2. One-paragraph factual scope ("The firm advises and appears in…").
3. **Typical matters** — a neutral list (e.g. "specific performance, injunction, partition, title and possession disputes").
4. **Forum** — where such matters are heard (District Court, High Court, NCLT, DRT, family court, arbitral tribunal).
5. **Documents often relevant** — informational only; no upload.
6. **Related areas** — 2–3 links.
7. **Contact** — "To discuss an appointment, contact the office."
*No "we will win", no case examples, no fees.*

#### Careers `/careers/`
- Internship eligibility, duration, what interns do, how to apply (email with subject line).
- A working form or a mailto; no broken form.
- If the firm does not currently run an internship programme, remove the page rather than leave it empty.

#### FAQ `/faq/`
Procedural only: how to make an appointment; what to bring; where the office is; whether the firm takes legal-aid matters; how confidentiality is handled; how conflicts are checked; how fees are discussed (process, not amounts).
*No "how long will my case take", no outcome predictions.*

#### Contact `/contact/`
- Address block, phone, email, hours.
- Static map image linking to Google Maps (privacy + performance).
- Form: name, email, phone, subject (select: appointment / general / careers), message, consent checkbox with link to privacy notice. **No document upload. No case-description prompt beyond a short message.** Clear note: "This form is for office enquiries. It does not create an advocate–client relationship."
- Accessibility: labels, error messages, no CAPTCHA if avoidable (use honeypot + rate limiting).

#### Legal pages
- **Disclaimer** — BCI acknowledgement gate (see §7.6), no-advice statement, no-solicitation statement, copyright.
- **Privacy** — DPDP notice: identity of fiduciary, data collected, purposes, legal basis (consent), retention, sharing/processors, rights, grievance officer, security, breach, updates.
- **Terms** — use of site, IP, no relationship, governing law (Indore/Madhya Pradesh), accuracy, external links.
- **Accessibility** — conformance target, known limitations, contact for accessibility issues.

### 6.4 Navigation model
- **Desktop:** wordmark left; four primary links right; phone number as plain text; no CTA button. A thin top rule and generous height carry the brand.
- **Mobile:** wordmark + menu button; full-screen menu with large type, office address and phone at the bottom; focus trapped; Escape closes; body scroll locked.
- **Footer:** sitemap columns (Firm, Practice, Legal), address, declaration.
- **Breadcrumbs** on all inner pages.
- **No sticky "Call now" bar, no WhatsApp bubble on load, no exit pop-up.**

### 6.5 Redirect map (old → new)

| Old URL | Action |
|---|---|
| `/about-us/` | 301 → `/about/` |
| `/our-expertise/` | 301 → `/practice-areas/` |
| `/litigation/` | 301 → `/practice-areas/` (or the closest area page) |
| `/non-litigation/` | 301 → `/practice-areas/` |
| `/financial-services/` | 301 → `/practice-areas/corporate-and-commercial/` |
| `/property-registration-services/` | 301 → `/practice-areas/documentation-and-registration/` |
| `/e-stamp/` | 301 → `/practice-areas/documentation-and-registration/` |
| `/startup/` | 301 → `/practice-areas/corporate-and-commercial/` |
| `/internships/`, `/internship/` | 301 → `/careers/` |
| `/team/` | 301 → `/people/` |
| `/our-clients/` | 410 (removed — testimonials) |
| `/faq/` | 200 (rewritten) |
| `/contact-2/` | 301 → `/contact/` |
| `/gallery1/` | 410 |
| `/attorney/jayesh/` | 301 → `/people/jayesh-dohriya/` (if retained) |
| `/attorney/riaz-hasan/` | 301 → `/people/abhishek-parashar/` |
| `/attorney/istiac-hasan/` | 301 → `/people/` |
| `/disclaimer/`, `/privacy-policy/`, `/terms-and-conditions/` | 301 → `/legal/...` |
| Shop, cart, checkout, my-account, sample-page, home-two, blog variants, team-two/three/four, case-results | 410 |

**Also:** submit a new `sitemap.xml`, update `robots.txt`, keep the canonical host (`https://jandaassociates.in`), and set a custom 404 with links to the main sections.

---

## 7. Design direction

### 7.1 Concept — "The Quiet Practice"
The site should feel like a well-made document, not a campaign. Editorial hierarchy, generous margins, restrained colour, real typography, and a single accent used sparingly. The reference points are independent journals and architecture practices, not law-firm templates.

What this avoids: gavels, scales, columns, handshakes, "justice" imagery, gold gradients, dark-blue corporate gradients, stock lawyers pointing at documents, carousels, count-up statistics.

### 7.2 Visual identity

**Palette** (already staged as design tokens — `design-system/css/tokens.css`):

| Token | Hex | Use |
|---|---|---|
| Ink | `#15171B` | Body text, dark sections |
| Paper | `#F5F2EC` | Page background |
| Paper 2 | `#EFEBE3` | Alternating band |
| Stone | `#E6E0D5` | Cards, placeholders |
| Slate | `#5B6170` | Secondary text (5.6:1 on paper) |
| Brass | `#9C7A45` | Rules, large labels (decorative / ≥24 px) |
| Brass deep | `#7A5C2E` | Accent text (5.5:1 on paper) |
| Brass light | `#C9A56B` | Accent on ink (7.6:1) |
| Mist | `#A9ADB6` | Secondary text on ink (7.9:1) |

The palette is warm-neutral with a single brass accent. It reads as paper, ink and stamped foil — institutional without being cold. All text pairings meet WCAG AA; the brass is not used for small body text.

**Typography**
- Display: **Newsreader** (variable, self-hosted) — a contemporary serif with an editorial feel; italic for emphasis only.
- Text/UI: **Inter** (variable, self-hosted) — neutral, highly legible at small sizes.
- Scale: fluid `clamp()` from 375 px to 1440 px; display 44 → 96 px; body 16 → 17 px; line-height 1.02 for display, 1.6 for body.
- Labels: uppercase, 0.14em tracking, 11–13 px, used for section numbering and metadata.
- No third-party font CDN.

**Layout**
- 12-column grid, max width 1280 px, gutter 20–48 px.
- Asymmetric splits (5/7, 4/8) for editorial rhythm.
- Hairline rules (`1px`, 12% ink) as the primary divider — no card shadows in the main flow.
- Section numbering `01 — The firm`, `02 — Practice`, etc.
- Generous vertical rhythm: 72–144 px section spacing.
- A "particulars" component for BCI fields: definition-list layout, label in small caps, value in serif.

**Motion**
- Purposeful only: 12 px rise + opacity on reveal (700 ms, ease-out); rule draw on section entry; image mask reveal; header condenses to a floating pill after 80 px.
- No parallax, no scroll-jacking, no autoplay carousels, no cursor effects.
- All motion disabled under `prefers-reduced-motion: reduce`.
- Total JS budget: under 12 KB for site behaviour.

**Imagery**
- Firm-supplied photography of the actual office, the building, the team at work (with consent), and Indore architecture.
- If firm photography is unavailable, use licensed architectural/interior photography from a reputable stock library — never "lawyer" stock clichés.
- Treatment: natural colour, slight warmth, no heavy filters; 3:2 and 4:5 crops; `srcset` with AVIF/WebP.
- No images of documents with visible client data; no gavels.

**Iconography**
- Almost none. Where needed, 1.5 px line icons, 20 px, currentColor.
- No icon fonts. Inline SVG only.

### 7.3 Component inventory (staged)

The following are already specified in `C:\ABHI\jandaassociates\design-system`:
`Wordmark` · `SiteHeader` · `MobileMenu` · `Button` / `ArrowLink` · `Hero` / `PageHero` · `Breadcrumbs` · `SectionHeading` · `PracticeIndex` · `PersonCard` · `Particulars` (BCI fields) · `FaqList` · `ContactBlock` · `OfficeHours` · `LocalNav` · `Tag` · `Note` · `SiteFooter` · `DisclaimerGate` · `Reveal`.

Each maps 1:1 to a planned Astro component. The CSS is hand-written, token-driven and framework-free.

### 7.4 Page templates
1. **Home** — editorial, asymmetric, 6 sections.
2. **Standard inner page** — page hero, local nav (for practice/legal), prose column, contact strip.
3. **Practice-area page** — scope, typical matters, forum, documents, related areas.
4. **Person profile** — portrait/initials, particulars table, biography, areas, contact.
5. **Index page** — ruled list (practice areas, people).
6. **Legal page** — narrow measure, last-updated date, print styles.
7. **404** — short, useful, links to the four main sections.

### 7.5 Accessibility requirements (build gates)
- WCAG 2.2 AA: contrast, focus visible, target size ≥ 24×24 px (44 px for primary controls), no keyboard traps.
- Semantic landmarks; one `h1` per page; logical heading order.
- Skip link to `#main`.
- Mobile menu: `aria-expanded`, `inert` when closed, focus management, Escape.
- Forms: persistent labels, inline errors, `aria-describedby`, no placeholder-only labels.
- Reduced-motion support; no autoplaying media.
- Test with keyboard, screen reader (NVDA), 200% zoom, Windows High Contrast.

### 7.6 Disclaimer gate
National firms use a click-through acknowledgement before the site loads. Recommended pattern:
- A modal on first visit (session-stored, not a cookie): "The Bar Council of India does not permit advertisement or solicitation by advocates. By entering, you confirm you are seeking information about J and A Associates of your own accord and that no solicitation, advertisement or inducement has been made."
- Buttons: "I understand — enter" / "Leave".
- Must be keyboard accessible, dismissible, and must not trap users who decline (send them to a neutral page or close).
- The same statement repeated in the footer and on `/legal/disclaimer/`.

This is a risk-mitigation convention, not a legal shield. It must be paired with compliant content.

### 7.7 Performance budgets
| Metric | Target |
|---|---|
| LCP (4G, mid-range Android) | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| JS shipped | < 30 KB gzip total |
| CSS | < 25 KB gzip |
| Homepage transfer | < 500 KB (excluding hero image) |
| Fonts | 2 families, variable, subset, `font-display: swap`, self-hosted |
| Third parties | 0 at runtime (map is a static image; analytics server-side) |

### 7.8 Technical recommendation
- **Astro** static output, zero client framework, hand-written CSS with tokens, vanilla JS for menu/reveal/accordion.
- Content in Markdown/MDX collections so practice pages and profiles are data, not duplicated markup.
- Build-time checks: HTML validation, link check, axe-core, Lighthouse CI.
- Hosting: Cloudflare Pages / Netlify / Vercel (static). TLS, HSTS, security headers, `sitemap.xml`, `robots.txt`.
- Forms: a small serverless handler with spam honeypot, rate limiting, email notification to the firm; no third-party form SaaS unless DPDP terms are in place.
- **No CMS at launch** unless the firm needs to edit copy independently; if so, use a git-based editor, not WordPress.

---

## 8. Competitor and gap analysis

### 8.1 National firms (reference for structure, not for copy)

| Firm | Structure | Notable pattern | What to adopt | What not to copy |
|---|---|---|---|---|
| Khaitan & Co | Expertise · People · News · Legacy · Thought Leadership · Careers | Full-screen disclaimer gate; practice/sector split; restrained nav | Gate; practice taxonomy; people depth | Awards, "best" title tag, deal claims |
| Cyril Amarchand Mangaldas | Practices · Sectors · People · Innovation · Thought Leadership | Very deep taxonomy; sector-based browsing | Sector/forum framing on practice pages | Scale-dependent claims; awards |
| Nishith Desai Associates | Knowledge site with acknowledgement; research-heavy | Content as the product | Acknowledgement gate | Knowledge-site volume (not sustainable for a 3-person firm) |
| Trilegal | Industries · Practices · People · Insights | Clean, modern, strong news module | Editorial calm; clear people index | "Leading law firm" positioning; recognition badges |
| Shardul Amarchand Mangaldas | About · Services · People · Awards · Insights | Corporate, credentials-led | Disclaimer wording | Rankings, deal tombstones, "legacy" claims |

**Lesson:** the national firms' credibility comes from depth (people, practices, publications) — and even they carry compliance risk in their awards/deals sections. A small firm cannot imitate the depth, and should not imitate the claims.

### 8.2 Indore firms

| Firm | Observed pattern | Gap / opportunity |
|---|---|---|
| Saxena & Tatke | Corporate-style site, minimal visible content in crawl | Opaque; opportunity to be more informative |
| Raghuvanshi Vaidya & Partners | Full-service, client logos, testimonials, "leading", "most reliable" | Heavy promotional claims; opportunity to be factual |
| Veer Kumar Jain & Associates | "Trusted since 1979", "best outcomes", appointment CTA | Experience claim is strong but copy is promotional |
| Lex Maven | "40 years of excellence", client section, blog, appointments | Content-heavy; awards/claims; opportunity: restraint |
| Fortunewise Legal | Modern, research-led positioning, "Start Enquiry", reviews, fee estimates | Closest to a funnel; clear compliance risk |
| Sapphire Juris | "Certified for Quality", 500+ cases, 98% satisfaction, 35+ years | Quantified claims that invite scrutiny |

**Market gap:** every local competitor is competing on the same axis — superlatives, statistics, testimonials, and conversion prompts. None is competing on **credibility through specificity**: exact enrolment particulars, real office information, clear scope per practice area, working accessibility, and speed. That is the position available to J and A Associates.

**Positioning statement for the site:** *A law practice in Indore. The firm's work, its people and its office — stated plainly.*

---

## 9. Compliant WhatsApp automation (proposal only — no implementation)

> Per your instruction, nothing is built until this architecture is approved. The design below is **operational only**: no legal advice, no case assessment, no marketing, no AI.

### 9.1 Principles
1. **Inbound only.** The firm never initiates a conversation, never buys lists, never broadcasts.
2. **No legal advice.** No message interprets law, evaluates a matter, or predicts an outcome.
3. **No case intake.** The channel shares logistics (hours, address, documents checklist for a first meeting, appointment process); it does not collect case facts.
4. **Human in the loop.** Anything substantive is routed to a person during office hours.
5. **Consent and transparency.** First reply states who is messaging, why, and how to stop.
6. **Data minimisation and retention.** Name/number/message retained only as long as needed; deletion schedule published.
7. **Auditability.** Every automated message is versioned and logged; opt-outs honoured immediately.

### 9.2 Architecture

```
User's WhatsApp
      │  (user initiates)
      ▼
WhatsApp Business Platform (Cloud API)  ──►  Webhook (serverless)
      │                                          │
      │                                          ├─ Intent classifier (rules, not AI)
      │                                          ├─ Static response library (approved copy)
      │                                          ├─ Office-hours check
      │                                          └─ Audit log (message id, template id, timestamp)
      │
      ▼
Firm inbox (WhatsApp Business app / shared inbox)
      └─ Human agent replies during office hours
```

**Components**
- Verified WhatsApp Business Account (Meta business verification), one dedicated number.
- Cloud API with a serverless webhook (no always-on server).
- A **rules-based** router: keyword → approved static reply. Not an LLM, not a model, not "AI".
- Template messages only where Meta requires them (e.g. a reply outside the 24-hour customer-service window), and only **utility** category — never marketing.
- Shared inbox with at least two named agents; escalation path to an advocate.
- Retention job that deletes closed conversations after the published period.

### 9.3 Approved flows

| User message | Automated reply (example) |
|---|---|
| "Hello" / "Hi" | "Hello — this is the office of J and A Associates, Indore. This channel is for appointment and office enquiries only. We do not give legal advice here. Office hours: Mon–Sat, 10:00–18:00. How can we help with an appointment?" |
| "Address" / "Location" | Full address + Google Maps link + landmark. |
| "Timing" / "Hours" | Office hours + "closed on Sundays and public holidays" (confirm). |
| "Documents" / "What to bring" | Generic checklist: ID, any notices/receipts/agreements relevant to the matter, a short written timeline. "Please do not send confidential documents through WhatsApp." |
| "Appointment" | "Please share your name and a preferred day/time. The office will confirm. This does not create an advocate–client relationship." |
| "Fees" | "Fees are discussed with the advocate after the scope of work is understood. The office can arrange an appointment." (No amounts, no free consultation.) |
| "Case status" | "Please contact the advocate handling your matter directly, or call the office on +91-7489992968." |
| Anything substantive / legal question | "I can't advise on that here. The office will arrange a time to speak with an advocate. Please share your name and a convenient time." |
| "Stop" / "Unsubscribe" | Immediate opt-out confirmation; number added to suppression list; no further messages. |

**Outside office hours:** one static reply with hours and the email address; no follow-up messages.

### 9.4 Hard prohibitions
- No outbound campaigns, broadcasts, or "festival greetings" to client lists.
- No "free consultation" messaging.
- No case evaluation, merit assessment, or document review over chat.
- No automated follow-ups ("just checking in"), no re-engagement sequences.
- No AI-generated replies, no summarisation of user messages, no sentiment scoring.
- No sharing of one client's information with another; no group chats for matters.
- No payment collection through chat.
- No use of personal WhatsApp numbers for firm business.

### 9.5 Data protection
- Publish the WhatsApp channel in the privacy notice: purpose, retention, processors (Meta), grievance contact.
- Store message content encrypted at rest; restrict access to named agents.
- Do not sync WhatsApp contacts to marketing tools.
- Log only what is needed (timestamp, template, agent, outcome) — not message bodies beyond the retention window.
- Honour deletion requests within the DPDP timeline.

### 9.6 What "automation" means here
It means **deterministic replies to a fixed set of operational questions**, with a human takeover. That is the maximum defensible scope. Anything more — matching, triage, advice, document handling — moves from operations into legal services and into advertising/solicitation risk.

---

## 10. Open questions (required before Phase 2 copy)

1. **Firm name.** Is the correct public name "J and A Associates", "J & A Associates", or "Janda & Associates"? The brief says one thing; the site and domain say another. This affects the wordmark, legal pages and schema.
2. **Advocate particulars.** For each advocate: full name, enrolment number, date of enrolment, State Bar Council where originally enrolled, current roll, Bar Association membership, professional and academic qualifications. Without these, profiles must be limited to name and role — which weakens the site's main compliance advantage.
3. **Jayesh Dohriya and Akhil Singh Thakur.** Are they enrolled advocates? If not, may they be published as "Founder/CEO" and "Co-founder/COO" under **Firm leadership**, separate from the advocates section?
4. **Abhishek Parashar.** Is "Advocate (M.P. High Court)" the correct designation? Which courts is he admitted to? Any preferred biography?
5. **Practice areas.** Which of the currently listed areas are active? Please rank the 5–8 the firm wants to be known for. We should not publish 20 service lines with thin pages.
6. **Testimonials and client names.** Do you have written consent from Virtual Coworks, Multrix, Brainly and Native Technology to publish? Even with consent, the recommendation is to remove them. Please confirm removal.
7. **Statistics.** Can any of the figures (years, cases, clients) be substantiated? Recommendation: publish none.
8. **"24/7 Service".** Is the office actually reachable 24/7? If not, what are the real hours, and may we publish them?
9. **Contact workflow.** Who receives website enquiries? Which email/phone? What is the response-time commitment (internal, not published)? Should the form go to `info@` or a dedicated inbox?
10. **WhatsApp.** Does the firm already have a WhatsApp Business account and number? Who are the two agents? Approval to proceed with the §9 architecture?
11. **Photography.** Do you have (or can you arrange) photographs of the office, building and team? If not, approval to license architectural/interior photography.
12. **Domain, hosting and email.** Who controls `jandaassociates.in`, the current host, and DNS? Do we build on a staging subdomain? Is email on the same provider?
13. **Legal approval owner.** Who signs off the final copy — the firm's counsel, or a named partner? We need one approver and a written sign-off before launch.
14. **Launch scope.** Confirm the sitemap in §6 (including removal of Insights, Gallery, Our Clients) and the redirect plan. Confirm that the old site stays live until the replacement is approved.

---

## 11. Phase 2 plan and approval gates

### Phase 2 — Content and design (after answers to §10)
| Step | Output | Gate |
|---|---|---|
| 2.1 Content register | Verified facts, per-page copy deck, BCI field table, removals list | Firm/counsel sign-off |
| 2.2 Legal pages | Disclaimer, privacy (DPDP), terms, accessibility — drafted | Counsel review |
| 2.3 Wireframes | Low-fidelity, desktop + mobile, all templates | Your approval |
| 2.4 Visual design | Home + practice + profile comps using the staged tokens | Your approval |
| 2.5 Build spec | Component map, content model, redirect map, QA checklist | Internal |

### Phase 3 — Build (after 2.4 approval)
- Astro project, tokens, components, 15–18 pages.
- Content integration from the signed-off deck.
- Accessibility and performance gates: axe clean, Lighthouse ≥ 95 across categories, budgets in §7.7.
- Staging deployment with password protection.

### Phase 4 — QA and launch (after staging review)
- Cross-browser/device, keyboard, screen reader, 200% zoom.
- Link check, redirect verification, `sitemap.xml`, `robots.txt`, structured data validation.
- Security headers, form spam test, backup/rollback plan.
- Launch only on written approval; DNS switch in a low-traffic window; post-launch monitoring.

### Indicative timeline
Content and legal sign-off: 1–2 weeks (dependent on your inputs). Design: 1 week. Build: 2–3 weeks. QA/launch: 1 week.

### Explicitly deferred
WhatsApp implementation; Insights/blog; any AI feature; Google Business Profile optimisation; paid search; review-platform strategy.

---

## 12. Appendix

### A. Evidence and working files
- `C:\ABHI\law firm\Current_Platform_Review.pdf` / `.txt` — client review.
- `C:\ABHI\law firm\Improvements_and_Suggestions.pdf` / `.txt` — proposals (AI scope rejected).
- `C:\Users\user1\AppData\Local\Temp\opencode\pdfread\site_content.txt` — extracted text/headings of 22 pages.
- `C:\Users\user1\AppData\Local\Temp\opencode\pdfread\weight.cjs` — resource-weight audit.
- `C:\Users\user1\AppData\Local\Temp\opencode\pdfread\competitors.txt` — competitor captures.
- `C:\ABHI\Carzspa\audit\desktop.png`, `mobile.png` — first-paint captures (blank hero).
- `C:\ABHI\Carzspa\audit\live-full-desktop.png`, `live-full-mobile.png` — full-page captures.
- `C:\ABHI\Carzspa\audit\axe.json` — raw accessibility results.
- `C:\ABHI\jandaassociates\design-system\` — staged tokens, base CSS, components, behaviour JS (not yet wired to pages).

### B. Legal sources consulted
- BCI circular STBC(Cir.) No. 7/2008, dated 30 April 2008, Resolution No. 50/2008 (Rule 36 proviso and Schedule).
- BCI Rules, Part VI, Chapter II — Standards of Professional Conduct and Etiquette, including Rule 20 (no contingent fees) and Rule 36 (no solicitation/advertising).
- Advocates Act, 1961, s.35.
- *Bar Council of Maharashtra v. M.V. Dabholkar* (1976) 2 SCC 291.
- *Tata Press Ltd. v. MTNL* (1995) 5 SCC 139.
- *J.N. Gupta v. D.C. Singhania* (Delhi, professional ethics).
- *P.N. Vignesh v. Chairman, Bar Council of India*, 2024 SCC OnLine Mad 2770 (Madras HC, 3 July 2024).
- BCI press release dated 17 March 2025 (reported caution on social-media solicitation).
- Digital Personal Data Protection Act, 2023; DPDP Rules, 2025 (notified 14 November 2025); PIB brief dated 17 November 2025.

### C. Copy guardrail — quick reference for writers
**Do not write:** best, top, leading, expert, specialist, trusted, renowned, No. 1, guaranteed, win, success rate, no win no fee, free consultation, 24/7, limited time, book now, client names, testimonials, case results, awards, rankings, comparisons.
**Do write:** name, address, hours, enrolment particulars, qualifications, areas of practice, forums, process, documents, appointment logistics, confidentiality policy.
**Test for every sentence:** *Is this a fact about the firm, or a claim about its quality?* If it is a claim, delete it.

---

*End of Phase 1 report. Awaiting approval and answers to §10 before Phase 2.*
