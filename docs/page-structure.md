# J and A Associates — Page Structure & Information Architecture

Phase 2 deliverable · 30 Nov 2026 · Companion to the design system at `design-system/index.html`

**v2 (30 Nov 2026):** visual system changed to an Awwwards-style system at the client's request: Inter Tight, greyscale palette, 8/12/14px radii, uppercase display headings, card grids and a floating bottom dock. Page structure, sitemap and content below are unchanged except where noted.

Status key: **Ready** = content exists on the current site and has been rewritten · **Partner** = needs facts from the partners · **Legal** = needs partner sign-off for Bar Council compliance

---

## 1. Navigation

**Top bar (static):** monogram + firm name on the left; telephone and email as outline buttons on the right (hidden under 640px).

**Primary: floating bottom dock (5 items):** J&A tile (back to top) · About · Practice areas · People · FAQ · Contact (light end tile)

- Fixed 30px from the bottom, centred; translucent dark bar with 60px tiles, as on awwwards.com.
- Contact is *where to find us*, not a call to action. Its label never changes to "Book", "Consult" or similar.
- Under 768px the four links fold into a **Menu** button; the panel opens upward above the dock. Esc closes it and returns focus; clicking outside closes it.
- On the homepage the dock highlights the section in view.
- No mega-menu: five practice pages fit on one index page.

**Footer:** monogram + address · Firm · Practice (5 pages) · Legal (Disclaimer, Privacy Notice, Terms of Use) · oversized uppercase firm name · one-line Bar Council notice · ©.

**Entry gate:** Bar Council disclaimer as a native `<dialog>` (dark popup) on first visit in a browser session. "I agree" dismisses it; "I do not agree" replaces the content with a short note. Esc and any other close reopen it until the visitor agrees. Page HTML is fully rendered behind it, so search engines can index content.

---

## 2. Sitemap

```
/                                   Home
/about                              About the Firm
/practice-areas                     Practice Areas (index)
  /practice-areas/criminal
  /practice-areas/family-matrimonial
  /practice-areas/civil-property
  /practice-areas/corporate-commercial
  /practice-areas/documentation-advisory
/people                             People (index)
  /people/{slug}                    Advocate profile (one per person)
/faq                                Frequently Asked Questions
/careers                            Careers & Internships
/contact                            Contact
/disclaimer                         Disclaimer
/privacy                            Privacy Notice
/terms                              Terms of Use
/404                                Not found
```

16 page templates; about 15 + N pages where N = number of people listed.

---

## 3. Page specifications

Each section lists: purpose → components → content → status.

### 3.1 Home `/` — template built: `design-system/home.html`

| # | Section | Components | Content | Status |
|---|---|---|---|---|
| — | Disclaimer gate | DisclaimerGate | Bar Council disclaimer (5 points) | Legal |
| — | Header | SiteHeader, MobileMenu | Nav | Ready |
| 0 | Hero | Hero | Eyebrow "Advocates · Indore, Madhya Pradesh"; 3-line display statement; lede naming practice families; office and contact meta | Ready |
| 01 | The firm | SectionHeading, prose | Two short paragraphs; year established and courts | Partner (year, courts) |
| 02 | Practice areas | SectionHeading, PracticeIndex | 5 rows: title, family tag, one-line scope | Ready |
| 03 | People | SectionHeading, PersonCard × N | Name, designation, one particulars line | Partner (titles, enrolment, photos) |
| 04 | Questions | SectionHeading, FaqList | 4 procedural questions + link to /faq | Ready |
| 05 | Office | SectionHeading, OfficeHours, ContactBlock | Address, phone, email, WhatsApp, map link, hours | Partner (hours) |
| — | Footer | SiteFooter | | Ready |

### 3.2 About the Firm `/about`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero, Breadcrumbs | "About the firm"; one-sentence lede | Ready |
| The firm | Prose | Where the firm is, what work it does, whom it acts for. Rewritten from current About page with all claims removed ("best", "excellence", "sets us apart", "law firm of choice") | Ready |
| How the firm works | Prose (3 short blocks) | Communication with clients, confidentiality, fees discussed directly. Only statements partners confirm as accurate | Partner |
| Courts and forums | Simple list | Courts and tribunals where the advocates regularly appear | Partner |
| People | PersonCard × N | Same as Home | Partner |
| Office | ContactBlock | | Partner (hours) |

### 3.3 Practice Areas index `/practice-areas`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero | "Practice areas"; lede: the firm's work falls into litigation and advisory | Ready |
| Litigation | SectionHeading, PracticeIndex | Criminal; Family & Matrimonial; Civil & Property; Corporate & Commercial | Ready |
| Advisory | SectionHeading, PracticeIndex | Documentation & Advisory; Civil & Property (registration, title); Corporate & Commercial (formation, compliance) | Ready |
| Note | Note | General information only, not legal advice | Ready |

### 3.4 Practice area detail `/practice-areas/{slug}` — template built: `design-system/practice.html`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero, Breadcrumbs | Practice number + family; title; one-sentence scope | Ready |
| On this page | LocalNav (sticky, scroll-spy) | Anchors to sections below; hidden under 900px | — |
| Matters handled | Prose list | Matter types from the current site | Ready |
| How a matter proceeds | Prose ordered list + Note | General procedural stages; "not legal advice" note | Legal (check BNSS / BNS terminology for criminal) |
| Advocates in this area | PersonCard (compact) | Who handles this work | Partner |
| Related questions | FaqList | 2–3 questions tagged to this area | Ready |
| Other practice areas | PracticeIndex | Remaining areas | Ready |

**Matter lists per page (from current site):**

- **Criminal:** anticipatory bail; bail; quashing; defence at trial; appeals against conviction.
- **Family & Matrimonial:** divorce; mutual-consent divorce; maintenance and alimony; restitution of conjugal rights; judicial separation; child custody.
- **Civil & Property:** suits for partition, possession and injunction; succession; probate; title search; property registration; RERA registration.
- **Corporate & Commercial:** commercial and contractual disputes; registration of companies, firms and LLPs; M&A, joint ventures and private equity; labour and corporate compliance; cyber crime and data protection issues; negotiation and settlement between companies.
- **Documentation & Advisory:** drafting of agreements, MOUs and RFPs; legal notices (cease and desist, default, eviction, breach, demand); trademark and IPR registration; consumer disputes; society registration; pre-mediation counselling.

**Held pending partner decision (Rule 47 question):** e-stamp, GST registration, MSME/Udyam, trade licence, Gumasta licence, factory licence, "Financial Services".

### 3.5 People index `/people`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero | "People"; lede: the advocates of the firm | Ready |
| Grid | PersonCard × N | Ordered by seniority as partners decide | Partner |

### 3.6 Advocate profile `/people/{slug}` — template built: `design-system/person.html`

| Section | Components | Content | Status |
|---|---|---|---|
| Breadcrumbs | Breadcrumbs | | — |
| Portrait + intro | Portrait, label, h1, lede | Designation; one sentence on practice | Partner |
| Professional particulars | Particulars | Enrolled with (State Bar Council, year) · Current roll · Bar Association · Qualifications · Courts of practice · Areas of practice · Email | Partner |
| Other members | PersonCard × N | | Partner |

Profiles never show ratings, percentages, case counts, client names or outcomes.

### 3.7 FAQ `/faq`

Grouped accordions. Procedural only; no answers to legal questions.

| Group | Questions | Source |
|---|---|---|
| Using this website | Does contacting the firm create a lawyer–client relationship? · Should I send documents by email or WhatsApp before meeting? · How is my information used? (→ Privacy Notice) | Disclaimer, new |
| Meeting an advocate | What should I bring to a first meeting? · Where is the office and how do I get there? · Which languages do the advocates work in? | Current FAQ, new |
| Fees | How are fees decided? | Current FAQ (rewritten without "transparent" / "flexible" claims) |
| Existing matters | How can I find out the status of my matter? | Current FAQ |
| Disputes | Does the firm handle matters through mediation or arbitration? | Current FAQ Q5 (answer was attached to a duplicated question) |

Status: Ready except languages (Partner).

### 3.8 Careers & Internships `/careers`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero | "Careers and internships" | Ready |
| Internships | Prose | Fields available: Litigation, Non-litigation (current form options) | Partner (duration, eligibility) |
| Application form | Form | Name, email, phone, college and place, year of study, field, message, résumé upload. Removes gender and parent's phone (not needed — DPDP data minimisation). Consent line + Privacy link | Legal |

### 3.9 Contact `/contact`

| Section | Components | Content | Status |
|---|---|---|---|
| Page hero | PageHero | "Contact"; lede: address and how to reach the office | Ready |
| Details | ContactBlock | Address, telephone, email, WhatsApp, directions | Ready |
| Office hours | OfficeHours | | Partner |
| Getting there | Prose | Landmark directions within Vijay Nagar | Partner |
| Note | Note | Do not send confidential details before meeting an advocate | Ready |

No enquiry form. No embedded Google Map iframe (performance and privacy); a "Open in Google Maps" link instead.

### 3.10 Disclaimer, Privacy Notice, Terms of Use

Long-form `Prose` pages on the narrow container.

- **Disclaimer** — expanded version of the gate text. Legal.
- **Privacy Notice** — new, DPDP Act 2023 / DPDP Rules 2025 structure: what is collected (internship form, emails, WhatsApp messages, cookie-less analytics), purpose, retention, rights, grievance contact. Legal.
- **Terms of Use** — rewritten with the correct firm name and domain (current text names "lexmaven.com"). Legal.

### 3.11 404

Short message, link to Home and the five primary pages.

---

## 4. Component inventory

Built in the review build (`design-system/css/components.css`); each becomes one Astro component.

| Component | Props (planned) | Used on |
|---|---|---|
| `SiteHeader` | `current` | All |
| `MobileMenu` | — | All |
| `SiteFooter` | — | All |
| `DisclaimerGate` | — | All (first visit) |
| `Wordmark` | `variant` | Header, footer |
| `Hero` | `eyebrow, lines[], lede, meta` | Home |
| `PageHero` | `label, title, lede, breadcrumbs` | All inner pages |
| `Breadcrumbs` | `items[]` | Inner pages |
| `SectionHeading` | `index, label, title, intro?, aside?` | All |
| `PracticeIndex` | `items[]` (from content collection) | Home, Practice index, Practice detail |
| `PersonCard` | `person, size` | Home, About, People, Practice detail, Profile |
| `Particulars` | `person` | Profile |
| `Portrait` | `src?, initials` | Person card, Profile |
| `FaqList` | `items[]` | Home, FAQ, Practice detail |
| `ContactBlock` | — (from site config) | Home, About, Contact |
| `OfficeHours` | — (from site config) | Home, Contact |
| `LocalNav` | `items[]` | Practice detail, long legal pages |
| `Prose` | slot | Content pages |
| `Note` | slot | Practice detail, Contact, legal |
| `Button`, `ArrowLink` | `href, variant, size` | All |
| `Tag` | `label` | Practice rows |
| `Reveal` | `as, delay` | All |

---

## 5. Content model (Astro content collections)

```ts
// site config — one file, single source for NAP data
site: { name, legalName, address: {line1, line2, city, state, pin}, phone, email, whatsapp, mapsUrl, hours: [{days, open, close}] }

// people/*.md
person: {
  name, slug, designation, order,
  enrolment: { stateBarCouncil, year, currentRoll },   // Rule 36 Schedule
  barAssociation?, qualifications[], courts[], practiceAreas[] (refs),
  email, portrait?
}

// practice-areas/*.md
practiceArea: { title, slug, order, families: ('litigation'|'advisory')[], summary, matters[], body (procedure), faqs[] (refs) }

// faqs/*.md
faq: { question, group, order, practiceAreas[] (refs), answer }
```

The schema permits **only** the Rule 36 Schedule fields on people; there is no field for ratings, results or testimonials, so they cannot be added by accident.

---

## 6. Redirect map (old → new)

| Old URL | New | Code |
|---|---|---|
| `/about-us/` | `/about` | 301 |
| `/our-expertise/`, `/practice-areas-style2/` | `/practice-areas` | 301 |
| `/litigation/` | `/practice-areas` | 301 |
| `/non-litigation/` | `/practice-areas/documentation-advisory` | 301 |
| `/criminal-law/` | `/practice-areas/criminal` | 301 |
| `/our-expertise/family-law/` | `/practice-areas/family-matrimonial` | 301 |
| `/our-expertise/real-estate-law/`, `/property-registration-services/` | `/practice-areas/civil-property` | 301 |
| `/our-expertise/business-law/`, `/startup/` | `/practice-areas/corporate-commercial` | 301 |
| `/team/`, `/team-two/`, `/team-three/`, `/team-four/` | `/people` | 301 |
| `/attorney/jayesh/` | `/people/jayesh-dohriya` | 301 |
| `/attorney/istiac-hasan/` | `/people/akhil-singh-thakur` | 301 |
| `/attorney/riaz-hasan/` | `/people/abhishek-parashar` | 301 |
| `/faq/` | `/faq` | 301 |
| `/internships/`, `/internship/` | `/careers` | 301 |
| `/contact/`, `/contact-2/`, `/free-consultation/` | `/contact` | 301 |
| `/disclaimer/`, `/privacy-policy/`, `/terms-and-conditions/` | `/disclaimer`, `/privacy`, `/terms` | 301 |
| `/caseresult/*`, `/testimonials/`, `/our-clients/` | — | 410 |
| `/shop/`, `/cart*/`, `/checkout*/`, `/my-account/` | — | 410 |
| `/home-*`, `/*-home*`, `/home*-onepage/`, `/sample-page*/`, `/reliabilitys/` | — | 410 |
| `/blog*`, `/gallery1/`, `/financial-services/`, `/e-stamp/` | — | 410 (pending partner decision on the last two) |
| `/our-expertise/{traffic,bankruptcy,personal-injury,education}-law/`, `/corporate-security-2/` | `/practice-areas` | 301 |
| `/author/*` | `/` | 301 |

---

## 7. Open content items (blocking Phase 3 copy)

1. Registered firm name (J and A Associates vs Janda & Associates).
2. Per advocate: Rule 36 particulars, designation, practice areas, portrait.
3. Year established; courts of regular practice.
4. Office hours; appointment arrangements; languages spoken.
5. Decision on the business-registration services.
6. The firm logo as a vector file (SVG/AI/EPS); the wordmark in the review build is a placeholder.
7. Internship duration and eligibility.
8. Partner nominated to sign off copy for Bar Council compliance.
