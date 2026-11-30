# Phase 2 — Content Deck (Draft for Sign-off)

**Firm:** J and A Associates
**Scope:** All page copy, metadata, legal pages, form microcopy and structured data.
**Status:** Draft v1 — for firm/counsel review. Placeholders marked `[TBC]` must be supplied in writing before publication.

**Rules applied**
- Only BCI-schedule-aligned particulars are published: name, address, phone, email, enrolment particulars, qualifications, areas of practice, plus a truth declaration.
- No testimonials, client names, statistics, success claims, superlatives, fee statements, free consultations, guarantees or "24/7".
- Every sentence is either a fact about the firm or a description of process. No sentence claims quality.
- Nothing here is legal advice to a reader; the site is informational.

**How to review this deck**
1. Read the page copy.
2. Replace every `[TBC]` with verified information, or delete the sentence containing it.
3. Mark any sentence that overstates the firm's work; we will cut it.
4. Counsel signs the legal pages (§12).
5. Sign-off unlocks wireframes and build.

---

## 1. Global elements

### 1.1 Navigation
Primary: **The Firm** · **People** · **Areas of Practice** · **Contact**
Utility (footer/legal): Disclaimer · Privacy · Terms · Accessibility · Careers

### 1.2 Wordmark
`J and A` (display serif, with the ampersand implied by "and") over `ASSOCIATES` in tracked caps.
Accessible name: "J and A Associates — home".

### 1.3 Header contact line
`+91 74899 92968` (plain text link, no button)
Do not label it "Call now".

### 1.4 Footer
```
J and A Associates
Plot No. 27, 5th Floor, Gravity Mall
Mechanic Nagar Extension, Scheme 54
Vijay Nagar, Indore, M.P. – 452010
+91 74899 92968
info@jandaassociates.in

The Firm        Areas of Practice      Legal
About           Civil & Property       Disclaimer
People          Criminal               Privacy
Careers         Family & Matrimonial   Terms
Contact         Corporate & Commercial Accessibility
                Insolvency & Bankruptcy
                Arbitration
                Regulatory & Compliance
                Documentation & Registration

The Bar Council of India does not permit advertisement or solicitation by
advocates. This website is for information only and does not constitute
legal advice or create an advocate–client relationship.

© 2026 J and A Associates. All rights reserved.
```
Note: remove the "Developed by J and A Associates" line; if a credit is required, use a neutral "Site by [studio]".

### 1.5 Disclaimer gate (first visit)
**Heading:** Information notice
**Body:**
> The Bar Council of India does not permit advertisement or solicitation by advocates in any form. By entering this website, you confirm that you are seeking information about J and A Associates of your own accord, and that no solicitation, advertisement or inducement has been made by the firm or its members.
>
> The content of this website is for general information only. It is not legal advice, and it does not create an advocate–client relationship. You should not act on any information here without obtaining advice specific to your circumstances.

**Buttons:** `I understand — enter` / `Leave`
**Small print:** `This notice is stored for this browser session only.`

### 1.6 Meta defaults
- **Title pattern:** `{Page} | J and A Associates, Indore`
- **Description pattern:** factual, 140–155 characters, no superlatives.
- **Canonical host:** `https://jandaassociates.in`
- **OG image:** `[TBC — 1200×630, office exterior or wordmark on paper]`
- **Language:** `en-IN`

### 1.7 Structured data (site-wide)
```json
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "J and A Associates",
  "url": "https://jandaassociates.in/",
  "telephone": "+91-7489992968",
  "email": "info@jandaassociates.in",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar",
    "addressLocality": "Indore",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "452010",
    "addressCountry": "IN"
  },
  "areaServed": { "@type": "City", "name": "Indore" },
  "openingHoursSpecification": "[TBC — only if hours are confirmed]",
  "employee": "[TBC — only for enrolled advocates, with jobTitle 'Advocate']"
}
```
Do **not** add `aggregateRating`, `review`, `award`, `priceRange` or `founder` with unverified data.

---

## 2. Home `/`

**Title:** `J and A Associates | Law Practice in Indore`
**Description:** `J and A Associates is a law practice in Vijay Nagar, Indore, Madhya Pradesh. Areas of practice, people and office contact details.`
**H1:** `J and A Associates`

### Hero
> **J and A Associates**
> A law practice in Indore, Madhya Pradesh.
>
> The firm's work covers civil and property disputes, criminal matters, family and matrimonial matters, commercial and corporate advisory, insolvency, arbitration, regulatory compliance, and documentation and registration.
>
> `Plot No. 27, 5th Floor, Gravity Mall, Vijay Nagar, Indore 452010`
> `View contact details →`

*Design note: no image behind the text; paper background, large serif wordmark, a single hairline rule.*

### 01 — The firm
> J and A Associates is a law firm based in Vijay Nagar, Indore. The firm advises individuals, businesses and institutions on matters before courts and tribunals in Indore and Madhya Pradesh. `[Confirm wording.]`
>
> The practice is organised around eight areas: civil and property litigation, criminal law, family and matrimonial matters, corporate and commercial work, insolvency and bankruptcy, arbitration, regulatory and compliance, and documentation and registration.
>
> `More about the firm →`

*Cut the second paragraph if the eight areas are not confirmed (Q5).*

### 02 — Areas of practice
Intro line: `The firm's areas of practice are set out below. Each page describes the kind of work involved and the forum in which such matters are ordinarily heard.`

List (ruled rows, each links):
1. **Civil and Property Litigation** — title, possession, partition, specific performance, injunctions.
2. **Criminal Law** — complaints, bail, trial and appeal.
3. **Family and Matrimonial** — separation, divorce, maintenance, custody, succession.
4. **Corporate and Commercial** — contracts, company and LLP matters, commercial advisory.
5. **Insolvency and Bankruptcy** — proceedings before the NCLT and related forums.
6. **Arbitration** — domestic arbitration and enforcement of awards.
7. **Regulatory and Compliance** — labour, corporate and sectoral compliance.
8. **Documentation and Registration** — drafting, stamping, registration, title search.

`All areas of practice →`

### 03 — People
> **Abhishek Parashar** — Advocate
> `Enrolment No. [TBC] · [TBC] State Bar Council`
>
> **Jayesh Dohriya** — Founder and CEO
> `BALLB`
>
> **Akhil Singh Thakur** — Co-founder and COO
> `[TBC]`

`People →`

*If Jayesh and Akhil are not enrolled advocates, they stay under "Firm leadership" and are never described as attorneys.*

### 04 — The office
> The office is at Gravity Mall in Vijay Nagar, Indore. Appointments are by prior arrangement.
>
> **Address** — Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar, Indore, Madhya Pradesh 452010
> **Telephone** — +91 74899 92968
> **Email** — info@jandaassociates.in
> **Hours** — [TBC: e.g. Monday to Saturday, 10:00–18:00; closed Sunday and public holidays]
>
> `Directions` (static map image linking to Google Maps)

### 05 — Contact strip
> To make an appointment, call the office or write to us. Please do not send confidential documents through the website form.
>
> `Contact the office →`

---

## 3. The Firm `/about/`

**Title:** `About the Firm | J and A Associates`
**Description:** `About J and A Associates, a law practice in Vijay Nagar, Indore: the firm, its areas of practice, and how it works.`
**H1:** `The firm`

### Intro
> J and A Associates is a law firm in Indore, Madhya Pradesh. The firm works with individuals, businesses and institutions on contentious and advisory matters.

### The practice
> The firm's areas of practice are civil and property litigation, criminal law, family and matrimonial matters, corporate and commercial work, insolvency and bankruptcy, arbitration, regulatory and compliance, and documentation and registration.
>
> Matters are handled by the firm's advocates, with support from the firm's professional staff. `[Confirm structure]`

### How the firm works
> **First contact.** An appointment is arranged by telephone or email. The office will confirm the time and place.
>
> **Conflict check.** Before a matter is accepted, the firm checks for conflicts of interest.
>
> **Scope and fees.** The scope of work and the basis of fees are discussed and recorded before work begins. The website does not publish fee amounts.
>
> **Confidentiality.** Information shared with the firm is treated as confidential, subject to the firm's professional and legal obligations.
>
> **Communication.** The firm communicates with clients through the advocate handling the matter. `[Confirm preferred channels]`

### The office
Address, phone, email, hours (as §2.04). Static map.

### People
> `Meet the firm's people →`

**Do not include:** mission statements with "excellence", "integrity", "commitment", "client-centric"; founding-year claims unless verified; "why choose us".

---

## 4. People `/people/`

**Title:** `People | J and A Associates`
**Description:** `The advocates and leadership of J and A Associates, Indore, with enrolment particulars and areas of practice.`
**H1:** `People`

### Intro
> The firm's advocates and leadership are listed below. Enrolment particulars are published for enrolled advocates.

### Advocates

#### Abhishek Parashar
> **Advocate**
> Enrolment No. `[TBC]` · Enrolled `[TBC]` · `[TBC]` State Bar Council
> Bar Association: `[TBC]`
> Qualifications: `[TBC]`
> Areas of practice: criminal law, property law, family law, commercial law `[confirm]`

Profile page `/people/abhishek-parashar/`:
> Abhishek Parashar is an advocate at J and A Associates. He appears before `[TBC: courts]`.
>
> **Enrolment** — No. `[TBC]`, dated `[TBC]`, `[TBC]` State Bar Council; currently on the roll of `[TBC]`.
> **Qualifications** — `[TBC]`.
> **Areas of practice** — `[TBC]`.
> **Bar Association** — `[TBC]`.
>
> `Contact the office →`

*No "handled 500 matters", no "successfully", no client names.*

### Firm leadership

#### Jayesh Dohriya
> **Founder and Chief Executive Officer**
> BALLB
> `[TBC: other qualifications]`

> Jayesh Dohriya is the founder of J and A Associates and leads the firm's operations. `[Confirm wording; do not describe as an advocate unless enrolled.]`

#### Akhil Singh Thakur
> **Co-founder and Chief Operating Officer**
> `[TBC: qualifications]`

> Akhil Singh Thakur is co-founder and chief operating officer of the firm. `[Confirm wording.]`

**If either is an enrolled advocate,** move them into the Advocates section with full particulars and remove the leadership-only profile.

---

## 5. Areas of Practice `/practice-areas/`

**Title:** `Areas of Practice | J and A Associates, Indore`
**Description:** `The areas of practice of J and A Associates, Indore: civil and property, criminal, family, corporate, insolvency, arbitration, compliance, documentation.`
**H1:** `Areas of practice`

### Intro
> The firm's areas of practice are listed below. Each page sets out the kind of work involved, the forum in which such matters are ordinarily heard, and the documents that are often relevant at a first meeting.
>
> The list describes the firm's areas of work. It is not advice about any particular matter.

### Index rows
Each row: number, area name, one-line scope, arrow. No cards, no icons.

---

### 5.1 Civil and Property Litigation
`/practice-areas/civil-and-property-litigation/`

**Title:** `Civil and Property Litigation | J and A Associates`
**Description:** `Civil and property litigation at J and A Associates, Indore: title, possession, partition, specific performance, injunctions and related suits.`
**H1:** `Civil and property litigation`

> The firm's civil and property practice covers disputes over land, buildings and contracts, and the remedies available in civil courts.

**Matters**
> - Suits for title, declaration and possession
> - Partition and family settlement disputes
> - Specific performance of agreements to sell
> - Injunctions and interim protection
> - Recovery of money and damages
> - Landlord and tenant disputes
> - Easement, boundary and encroachment disputes
> - Appeals and revisions in civil matters

**Forum**
> Civil suits are ordinarily filed before the District Court or the civil judge having jurisdiction, depending on the value and nature of the claim. Appeals lie to the appellate court and, in appropriate cases, to the High Court of Madhya Pradesh.

**At a first meeting**
> It can help to bring the title documents, the agreement or notice complained of, any court papers already received, and a short written timeline of events. Please do not send original documents by post or through the website.

**Related**
> Documentation and registration · Arbitration · Insolvency and bankruptcy

> `To make an appointment, contact the office.`

---

### 5.2 Criminal Law
`/practice-areas/criminal-law/`

**Title:** `Criminal Law | J and A Associates, Indore`
**Description:** `Criminal law practice at J and A Associates, Indore: complaints, bail, trial, appeal and related proceedings.`
**H1:** `Criminal law`

> The firm's criminal practice covers proceedings at the stage of complaint, investigation, bail, trial and appeal.

**Matters**
> - Complaints and applications
> - Bail and anticipatory bail
> - Trial before magistrates and sessions courts
> - Criminal appeals and revisions
> - Applications for quashing
> - Matters concerning cheque dishonour
> - Cybercrime complaints `[confirm]`

**Forum**
> Criminal proceedings are ordinarily heard by the magistrate or sessions court having jurisdiction, with appeals and revisions before the sessions court or the High Court as applicable.

**At a first meeting**
> It can help to bring the FIR or complaint, any notice or summons, bail papers, and a short written timeline. Do not share original documents through the website.

**Related**
> Family and matrimonial · Civil and property litigation · Regulatory and compliance

---

### 5.3 Family and Matrimonial
`/practice-areas/family-and-matrimonial/`

**Title:** `Family and Matrimonial Matters | J and A Associates`
**Description:** `Family and matrimonial matters at J and A Associates, Indore: divorce, maintenance, custody, succession and related proceedings.`
**H1:** `Family and matrimonial matters`

> The firm's family practice covers matrimonial disputes, maintenance, custody and succession.

**Matters**
> - Divorce and judicial separation
> - Restitution of conjugal rights
> - Maintenance and alimony
> - Custody and visitation
> - Domestic violence proceedings
> - Succession and inheritance
> - Family settlements
> - Guardianship `[confirm]`

**Forum**
> Family matters are ordinarily heard by the family court or the civil court having jurisdiction, with appeals as applicable.

**At a first meeting**
> It can help to bring the marriage certificate, any prior orders or notices, and a short written timeline. Sensitive documents should be brought in person, not uploaded.

**Related**
> Civil and property litigation · Documentation and registration

---

### 5.4 Corporate and Commercial
`/practice-areas/corporate-and-commercial/`

**Title:** `Corporate and Commercial | J and A Associates, Indore`
**Description:** `Corporate and commercial work at J and A Associates, Indore: contracts, company and LLP matters, commercial advisory and documentation.`
**H1:** `Corporate and commercial`

> The firm advises businesses on contracts, entity formation, commercial arrangements and related documentation.

**Matters**
> - Company and LLP incorporation and filings `[confirm]`
> - Shareholder and partnership arrangements
> - Commercial contracts and service agreements
> - Employment and consultancy documentation
> - Due diligence and transaction support `[confirm]`
> - Joint ventures and MOUs `[confirm]`
> - Commercial disputes and recovery
> - MSME and Udyam registration `[confirm]`

**Forum**
> Commercial disputes are ordinarily heard by the commercial court or the civil court having jurisdiction, and in appropriate cases by tribunals or in arbitration.

**At a first meeting**
> It can help to bring the constitutional documents, the contract or term sheet, correspondence, and a short note on the commercial background.

**Related**
> Insolvency and bankruptcy · Arbitration · Regulatory and compliance · Documentation and registration

*Trim any bullet not confirmed. A short accurate list is stronger than a long generic one.*

---

### 5.5 Insolvency and Bankruptcy
`/practice-areas/insolvency-and-bankruptcy/`

**Title:** `Insolvency and Bankruptcy | J and A Associates`
**Description:** `Insolvency and bankruptcy work at J and A Associates, Indore: proceedings before the NCLT, claims and related matters.`
**H1:** `Insolvency and bankruptcy`

> The firm's insolvency practice covers proceedings under the Insolvency and Bankruptcy Code, 2016, and related recovery matters.

**Matters**
> - Applications before the National Company Law Tribunal
> - Claims and objections in insolvency proceedings
> - Resolution plan review `[confirm]`
> - Personal guarantor matters `[confirm]`
> - Avoidance and preferential transaction issues `[confirm]`
> - Related recovery proceedings

**Forum**
> Insolvency proceedings are ordinarily heard by the National Company Law Tribunal having jurisdiction, with appeals to the National Company Law Appellate Tribunal and the Supreme Court.

**At a first meeting**
> It can help to bring the demand notice, invoices, ledger extracts, any tribunal papers, and a short chronology.

**Related**
> Corporate and commercial · Civil and property litigation · Arbitration

---

### 5.6 Arbitration
`/practice-areas/arbitration/`

**Title:** `Arbitration | J and A Associates, Indore`
**Description:** `Arbitration practice at J and A Associates, Indore: domestic arbitration, interim measures, awards and enforcement.`
**H1:** `Arbitration`

> The firm's arbitration practice covers domestic arbitration, applications for interim measures, and proceedings relating to awards.

**Matters**
> - Arbitration clauses and agreements
> - Appointment of arbitrators
> - Interim measures under the Arbitration and Conciliation Act, 1996
> - Conduct of arbitration proceedings
> - Challenge to awards
> - Enforcement of awards
> - Pre-arbitration negotiation and settlement `[confirm]`

**Forum**
> Arbitration is conducted before the arbitral tribunal constituted under the agreement or by the court. Applications for interim measures and matters relating to awards are ordinarily heard by the commercial court or the High Court, as applicable.

**At a first meeting**
> It can help to bring the contract containing the arbitration clause, the notice invoking arbitration, correspondence, and any award or order.

**Related**
> Corporate and commercial · Civil and property litigation · Insolvency and bankruptcy

---

### 5.7 Regulatory and Compliance
`/practice-areas/regulatory-and-compliance/`

**Title:** `Regulatory and Compliance | J and A Associates`
**Description:** `Regulatory and compliance work at J and A Associates, Indore: labour, corporate, data protection and sectoral compliance.`
**H1:** `Regulatory and compliance`

> The firm advises on compliance obligations arising under labour, corporate and sectoral laws, and on the documentation that supports them.

**Matters**
> - Labour law registrations and returns `[confirm]`
> - Standing orders and internal policies `[confirm]`
> - Corporate records and statutory filings `[confirm]`
> - Data protection and privacy documentation `[confirm]`
> - Trade licences and registrations `[confirm]`
> - GST registration and related filings `[confirm]`
> - Trademark applications `[confirm]`
> - Regulatory notices and representations

**Forum**
> Compliance work is largely advisory and documentary. Where a notice or proceeding arises, it is ordinarily heard by the authority that issued it, with appeals as provided by the relevant statute.

**At a first meeting**
> It can help to bring the registration certificates, the notice or query received, and the relevant internal records.

**Related**
> Corporate and commercial · Documentation and registration

*This page carries the highest risk of overstating capability. Publish only the confirmed items.*

---

### 5.8 Documentation and Registration
`/practice-areas/documentation-and-registration/`

**Title:** `Documentation and Registration | J and A Associates`
**Description:** `Documentation and registration work at J and A Associates, Indore: drafting, stamping, e-stamp, registration and title search.`
**H1:** `Documentation and registration`

> The firm assists with the drafting, stamping and registration of documents, and with related searches and filings.

**Matters**
> - Drafting of agreements, notices and deeds
> - Legal notices
> - E-stamping and stamp duty `[confirm]`
> - Registration of property documents `[confirm]`
> - Title search and due diligence `[confirm]`
> - Society and trust registration `[confirm]`
> - Affidavits and declarations
> - Power of attorney

**Forum**
> Registration is ordinarily completed at the Sub-Registrar's office having jurisdiction over the property. Stamping is completed through the prescribed electronic or physical process.

**At a first meeting**
> It can help to bring the draft or existing document, the title papers, identity and address proof, and particulars of the parties.

**Related**
> Civil and property litigation · Corporate and commercial

---

## 6. Careers `/careers/`

**Title:** `Careers and Internships | J and A Associates`
**Description:** `Internship and career information at J and A Associates, Indore.`
**H1:** `Careers`

> The firm considers applications from law students and early-career lawyers from time to time.

### Internships
> Interns work with the firm's advocates on research, drafting and court preparation. `[Confirm scope]`
>
> **Eligibility** — `[TBC: year of study, institution requirements]`
> **Duration** — `[TBC]`
> **Location** — Indore office; in-person `[confirm]`
> **Stipend** — `[TBC: state only if offered]`
>
> **To apply,** write to `info@jandaassociates.in` with the subject line `Internship application — [your name]`, attaching a CV and a short covering note.

### Positions
> Current openings: `[TBC — if none, delete this section rather than leaving it empty.]`

*Remove the page entirely if the firm does not run a programme.*

---

## 7. FAQ `/faq/`

**Title:** `Frequently Asked Questions | J and A Associates`
**Description:** `Practical questions about contacting J and A Associates, appointments, documents and confidentiality.`
**H1:** `Questions`

> These answers cover practical matters. They are not legal advice, and they do not create an advocate–client relationship.

**How do I make an appointment?**
> Call the office on +91 74899 92968 or write to info@jandaassociates.in. The office will confirm a time. Appointments are by prior arrangement.

**Where is the office?**
> Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar, Indore, Madhya Pradesh 452010. `[Add landmark/directions.]`

**What are the office hours?**
> `[TBC — publish actual hours only.]`

**What should I bring to a first meeting?**
> Identity proof, any notice, order or agreement connected with the matter, and a short written timeline of events. Bring originals in person; do not send them through the website.

**Should I send documents through the website or WhatsApp?**
> No. The website form and the WhatsApp channel are for office enquiries only. Please do not send confidential documents through either channel.

**Does contacting the firm create an advocate–client relationship?**
> No. A relationship is created only when the firm has completed a conflict check and confirmed the engagement in writing.

**How are fees decided?**
> The scope of work and the basis of fees are discussed with the advocate before work begins. The website does not publish fee amounts.

**How is my information handled?**
> The firm handles personal information in accordance with its privacy notice. See `Privacy`.

**Do you take legal aid matters?**
> `[TBC — answer factually, or delete.]`

**How long will my matter take?**
> Timelines depend on the forum, the issues and the other parties. The firm does not predict outcomes or durations on the website. `[This answer is factual and should stay.]`

---

## 8. Contact `/contact/`

**Title:** `Contact | J and A Associates, Indore`
**Description:** `Contact J and A Associates at Gravity Mall, Vijay Nagar, Indore. Telephone, email, office hours and appointment enquiries.`
**H1:** `Contact`

### Office
> **J and A Associates**
> Plot No. 27, 5th Floor, Gravity Mall
> Mechanic Nagar Extension, Scheme 54
> Vijay Nagar, Indore, Madhya Pradesh 452010
>
> **Telephone** — +91 74899 92968
> **Email** — info@jandaassociates.in
> **Hours** — `[TBC]`
>
> `Directions` — static map image linking to `https://maps.google.com/?q=Gravity+Mall+Vijay+Nagar+Indore`

### Appointment enquiries
> To enquire about an appointment, complete the form below or call the office. The form is for office enquiries only. It does not create an advocate–client relationship, and it is not a channel for legal advice.
>
> Please do not include confidential documents or detailed case facts. A short description of the nature of your enquiry is enough.

**Form fields**
| Field | Label | Rules |
|---|---|---|
| Name | Full name | required, 2–80 chars |
| Email | Email address | required, valid |
| Phone | Telephone (optional) | optional, 7–15 digits |
| Subject | This enquiry is about | select: An appointment · A general enquiry · Careers |
| Message | Brief message | required, 20–500 chars, counter |
| Consent | I have read the privacy notice and agree to the firm using these details to respond to this enquiry. | required, link to `/legal/privacy/` |

**Submit button:** `Send enquiry`
**Success:** `Thank you. The office has received your enquiry and will respond during office hours.`
**Error (summary):** `Please check the highlighted fields.`
**Error (field):** `Enter your name.` / `Enter a valid email address.` / `Enter a brief message (20–500 characters).` / `Please confirm you have read the privacy notice.`

**Small print:** `This form is not for urgent matters. If you need urgent assistance, call the office.`

**Do not add:** "Free consultation", "Get a quote", "Submit your case", file upload, budget fields, "How did you hear about us".

---

## 9. 404

**Title:** `Page not found | J and A Associates`
**H1:** `Page not found`
> The page you were looking for is not available. It may have moved.
>
> `Home` · `The firm` · `Areas of practice` · `Contact`

---

## 10. Thank-you page `/contact/thank-you/` (noindex)
> **Thank you.**
> The office has received your enquiry and will respond during office hours.
>
> `Return to the homepage`

---

## 11. Legal pages

> Drafts for counsel review. Do not publish until signed off. Replace every `[TBC]`.

### 11.1 Disclaimer `/legal/disclaimer/`

**H1:** `Disclaimer`

> The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner.
>
> By accessing this website, you acknowledge that you are seeking information about J and A Associates of your own accord, and that there has been no form of solicitation, advertisement or inducement by the firm or its members.
>
> The content of this website is for general information only. It is not legal advice, and it should not be relied upon as such. No material on this website should be construed as creating an advocate–client relationship. Any communication through this website does not create such a relationship unless the firm has completed a conflict check and confirmed the engagement in writing.
>
> The firm does not guarantee any outcome in any matter. Descriptions of areas of practice are descriptions of the firm's work, not predictions or promises.
>
> While the firm takes care to keep the information accurate, it makes no warranty that the website is complete, current or error-free. The firm is not liable for any action taken in reliance on the content of this website.
>
> Links to third-party websites are provided for convenience only. The firm does not endorse or control those sites.
>
> All content on this website is the property of J and A Associates and may not be reproduced without permission.
>
> **Last updated:** `[TBC]`

### 11.2 Privacy notice `/legal/privacy/`

**H1:** `Privacy notice`

> This notice explains how J and A Associates ("the firm") handles personal data collected through this website and its office enquiry channels, in accordance with the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025.

**Who is responsible**
> J and A Associates, Plot No. 27, 5th Floor, Gravity Mall, Mechanic Nagar Extension, Scheme 54, Vijay Nagar, Indore, Madhya Pradesh 452010, is the data fiduciary for the personal data described in this notice.
>
> **Grievance contact:** `[Name]`, `[designation]`, `[email]`, `[phone]`, `[postal address]`.

**What we collect**
> - **Enquiry details:** name, email address, telephone number (if provided), subject and message.
> - **Technical data:** the pages requested and aggregate, non-identifying usage counts. `[Adjust to actual analytics.]`
> - **Office and WhatsApp enquiries:** name, contact number and the content of the message you send.
>
> We do not ask for identity documents, case files or sensitive personal data through this website, and you should not send them through the website or WhatsApp.

**Why we use it**
> - To respond to your enquiry and arrange an appointment.
> - To carry out a conflict check before any engagement.
> - To maintain office records and comply with legal and professional obligations.
> - To keep the website secure and understand aggregate usage.
>
> We do not use your data for marketing, profiling, automated decision-making or advertising.

**Consent and withdrawal**
> We process enquiry data on the basis of your consent, which you give by submitting the form. You may withdraw consent at any time by writing to the grievance contact. Withdrawal does not affect processing already carried out, and may mean we cannot respond to your enquiry.

**Retention**
> - Enquiries that do not become engagements: `[12 months]` from the last communication, then deleted.
> - Matter records: for the period required by professional and statutory obligations, and then deleted. `[Confirm with counsel.]`
> - Website analytics: aggregate only, `[14 months]`.
> - WhatsApp conversations: `[90 days]` after the enquiry is closed, unless a matter is opened.

**Sharing**
> We share personal data only with service providers who help us operate the website and communications (hosting, email, WhatsApp Business Platform), under appropriate terms, and where required by law or a court. We do not sell personal data. `[List processors and locations.]`

**Security**
> We use transport encryption, access controls and restricted staff access. No system is completely secure; if a breach affects you, we will notify you and the Data Protection Board of India as required.

**Your rights**
> You may ask for access to your personal data, correction or completion, erasure, or the nomination of another person to exercise your rights. Write to the grievance contact. We will respond within 90 days, and ordinarily sooner.

**Children**
> This website is not directed at children, and we do not knowingly collect their personal data.

**Cookies**
> `[State actual position. If no non-essential cookies are used: "This website does not use advertising or tracking cookies." If analytics are used, describe them and provide a consent mechanism.]`

**Changes**
> We may update this notice. The current version and its date are published here.
>
> **Last updated:** `[TBC]`

### 11.3 Terms of use `/legal/terms/`

**H1:** `Terms of use`

> These terms govern the use of this website. By using the website, you accept them.
>
> **Information only.** The content is general information. It is not legal advice and does not create an advocate–client relationship.
>
> **No solicitation.** Nothing on this website is an advertisement, solicitation or inducement to engage the firm.
>
> **Accuracy.** The firm aims to keep the content accurate and current but does not warrant that it is complete or error-free.
>
> **Intellectual property.** The text, design and marks on this website belong to the firm or are used with permission. You may not reproduce them without written consent.
>
> **Third-party links.** Links are provided for convenience. The firm is not responsible for third-party content.
>
> **Limitation of liability.** To the extent permitted by law, the firm is not liable for loss arising from reliance on the website.
>
> **Privacy.** Personal data is handled as described in the privacy notice.
>
> **Governing law.** These terms are governed by the laws of India, and the courts at Indore, Madhya Pradesh have jurisdiction.
>
> **Contact.** `info@jandaassociates.in`
>
> **Last updated:** `[TBC]`

### 11.4 Accessibility `/legal/accessibility/`

**H1:** `Accessibility`

> This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.
>
> **What we have done:** semantic structure, keyboard navigation, visible focus states, sufficient colour contrast, resizable text, reduced-motion support, and alternative text for informative images.
>
> **Known limitations:** `[TBC — list anything outstanding honestly, or state "None known at the date of publication."]`
>
> If you have difficulty using the website, write to `info@jandaassociates.in` or call +91 74899 92968 and we will provide the information in another format.
>
> **Last updated:** `[TBC]`

---

## 12. Metadata table

| Page | Title (≤60) | Description (≤155) |
|---|---|---|
| Home | J and A Associates \| Law Practice in Indore | J and A Associates is a law practice in Vijay Nagar, Indore, Madhya Pradesh. Areas of practice, people and office contact details. |
| The Firm | About the Firm \| J and A Associates | About J and A Associates, a law practice in Vijay Nagar, Indore: the firm, its areas of practice, and how it works. |
| People | People \| J and A Associates | The advocates and leadership of J and A Associates, Indore, with enrolment particulars and areas of practice. |
| Areas index | Areas of Practice \| J and A Associates | The areas of practice of J and A Associates, Indore: civil, criminal, family, corporate, insolvency, arbitration, compliance and documentation. |
| Civil & Property | Civil and Property Litigation \| J and A Associates | Civil and property litigation at J and A Associates, Indore: title, possession, partition, specific performance and injunctions. |
| Criminal | Criminal Law \| J and A Associates | Criminal law practice at J and A Associates, Indore: complaints, bail, trial, appeal and related proceedings. |
| Family | Family and Matrimonial \| J and A Associates | Family and matrimonial matters at J and A Associates, Indore: divorce, maintenance, custody, succession and related proceedings. |
| Corporate | Corporate and Commercial \| J and A Associates | Corporate and commercial work at J and A Associates, Indore: contracts, company and LLP matters and commercial advisory. |
| Insolvency | Insolvency and Bankruptcy \| J and A Associates | Insolvency and bankruptcy work at J and A Associates, Indore: proceedings before the NCLT, claims and related matters. |
| Arbitration | Arbitration \| J and A Associates | Arbitration practice at J and A Associates, Indore: domestic arbitration, interim measures, awards and enforcement. |
| Compliance | Regulatory and Compliance \| J and A Associates | Regulatory and compliance work at J and A Associates, Indore: labour, corporate and sectoral compliance. |
| Documentation | Documentation and Registration \| J and A Associates | Documentation and registration work at J and A Associates, Indore: drafting, stamping, registration and title search. |
| Careers | Careers and Internships \| J and A Associates | Internship and career information at J and A Associates, Indore. |
| FAQ | Frequently Asked Questions \| J and A Associates | Practical questions about contacting J and A Associates, appointments, documents and confidentiality. |
| Contact | Contact \| J and A Associates, Indore | Contact J and A Associates at Gravity Mall, Vijay Nagar, Indore. Telephone, email, office hours and appointments. |
| Disclaimer | Disclaimer \| J and A Associates | Information notice and disclaimer for the website of J and A Associates. |
| Privacy | Privacy Notice \| J and A Associates | How J and A Associates handles personal data collected through this website and office enquiry channels. |
| Terms | Terms of Use \| J and A Associates | Terms governing the use of the J and A Associates website. |
| Accessibility | Accessibility \| J and A Associates | Accessibility statement for the J and A Associates website. |

---

## 13. Placeholder register (must be resolved before publication)

| ID | Placeholder | Where | Owner | Blocking? |
|---|---|---|---|---|
| P1 | Enrolment no., date, State Bar Council, current roll, Bar Association | People, profiles, footer particulars | Firm | Yes |
| P2 | Abhishek Parashar qualifications and courts | Profile | Firm | Yes |
| P3 | Jayesh Dohriya / Akhil Thakur enrolment status | People, home | Firm | Yes |
| P4 | Office hours | Home, contact, footer, schema | Firm | Yes |
| P5 | Confirmed practice-area list and per-page bullets | 8 practice pages | Firm | Yes |
| P6 | Confirmed internships scope, eligibility, duration, stipend | Careers | Firm | No (page can be removed) |
| P7 | Grievance officer name, designation, contact | Privacy | Firm | Yes |
| P8 | Retention periods | Privacy | Firm + counsel | Yes |
| P9 | Processors and locations | Privacy | Firm | Yes |
| P10 | Cookie/analytics position | Privacy | Firm + build | Yes |
| P11 | Legal page review and sign-off | Disclaimer, privacy, terms, accessibility | Counsel | Yes |
| P12 | Photography / OG image | Home, people, social | Firm | No (licence fallback) |
| P13 | Google Maps place link | Contact | Firm | No |
| P14 | Directions/landmark | Contact | Firm | No |
| P15 | Whether legal-aid matters are accepted | FAQ | Firm | No (delete if not) |

---

## 14. What is deliberately absent

- No "Why choose us", "Our values" or mission statement.
- No statistics, counters, case results, client logos or testimonials.
- No fee information, free consultation, or "no win no fee".
- No awards, rankings, directory badges or media mentions.
- No "24/7", "instant" or response-time promises.
- No blog or insights section.
- No chat widget, AI assistant or case-evaluation tool.
- No newsletter signup.
- No stock images of gavels, scales or handcuffs.
- No cookie banner unless non-essential cookies are actually introduced.

---

*End of content deck v1. Next: resolve P1–P5 and P7–P11, then wireframes and visual comps.*
