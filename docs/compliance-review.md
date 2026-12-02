# Compliance review: Indian rules for the website

Reviewed 2 December 2026 against the rules that apply to an advocates' firm website in
India. This is a technical review of the website, not legal advice; a partner should
confirm the conclusions.

## Summary

| Area | Status |
| --- | --- |
| BCI Rule 36: advertising and solicitation | Complies. Public display of client feedback was switched off on 2 December 2026 |
| BCI Rule 36 website proviso (permitted particulars) | Complies; particulars pending from the firm are marked and block launch |
| BCI Rule 47: no business | Complies; doubtful services are held back for a partner decision |
| Online portals (Madras HC, July 2024; BCI directions) | Fixed in the SEO guide |
| Digital Personal Data Protection Act 2023 and Rules 2025 | Largely ready; three facts to confirm |
| IT Act 2000, s. 43A (reasonable security) | Complies |
| Consumer Protection Act 2019 | Not applicable to advocates' services |

## 1. Bar Council of India Rules, Part VI, Chapter II

**Rule 36 (no advertising or solicitation)**
- No superlatives ("best", "top", "No. 1", "expert"), success rates, case results,
  statistics, fee offers or "free consultation" anywhere on the site (checked by text
  search of all pages and content).
- A disclaimer gate is shown before the site can be used, confirming that the visitor
  came of their own accord and that no advertisement or inducement was made.
- SEO titles and descriptions are factual ("Criminal Lawyers in Indore") with no
  superlatives.
- **Client feedback is not published.** Testimonials are generally treated as
  advertising under Rule 36, and the Madras High Court's 2024 judgment shows courts and
  Bar Councils are actively enforcing the rule online. Visitors can still send feedback
  and admins review it, but it stays within the firm (`FEEDBACK_SHOW_PUBLIC` is off by
  default). Switching it on would need a partner's written acceptance of the risk of a
  misconduct complaint under s. 35 of the Advocates Act, 1961.

**Rule 36 proviso (what a website may carry)**
The 2008 amendment allows a website to state the advocate's name, contact details,
enrolment, Bar Association, qualifications and areas of practice. People pages carry
exactly these particulars. Missing facts are marked "to confirm", and the production
build refuses to run until they are supplied.

**Rule 47 (no business)**
Services that could amount to carrying on business (for example agency-style
registrations) are listed separately as "pending", and the production build refuses to
run until a partner decides whether to keep or drop each one.

## 2. Online listing portals

In *P.N. Vignesh v. Bar Council* (Madras High Court, 3 July 2024) the court held that
lawyer listings on Quikr, Sulekha and Justdial amount to solicitation, and directed the
Bar Councils to act. The BCI then directed State Bar Councils to take disciplinary action
and asked the portals to remove advocates' listings (Sulekha's appeal is reported as
pending before the Supreme Court).

*Fixed:* `docs/seo.md` previously suggested listing the firm on JustDial, Sulekha and
IndiaMART. It now says not to, and to ask for any old listings to be removed. A Google
Business Profile (a factual map listing) and Bar association directories remain in the
guide; a partner should confirm the firm is comfortable with the Business Profile.

## 3. Digital Personal Data Protection Act, 2023 and Rules, 2025

The Rules were notified in November 2025 with an 18-month phase-in; the notice, consent
and security duties of data fiduciaries apply from **May 2027**. The site is built to
meet them now:

- Privacy Notice lists each kind of data, its purpose and who receives it, and explains
  rights, withdrawal of consent and complaints to the Data Protection Board.
  *Fixed:* it now covers website feedback and the admin sign-in cookie.
- Each form collects only what it needs, carries its own consent line and links to the
  notice. *Fixed:* the feedback form now says how to have feedback removed.
- No tracking or advertising cookies. Visitors get no cookies at all.
- Feedback emails are never shown; only first name and last initial are published.

*Still to confirm (marked in the Privacy Notice):*
1. Retention periods for enquiries, internship applications, feedback and server logs.
2. The person who handles privacy grievances, and the response time.
3. How internship applications from under-18s are handled (verifiable parental consent).

## 4. Information Technology Act, 2000

- s. 43A and the 2011 SPDI Rules (reasonable security): HTTPS, hashed admin passwords
  (scrypt), hashed session tokens, HttpOnly/SameSite/Secure cookies, CSRF protection,
  rate limiting, no-index and no-cache headers on admin pages, and the database kept
  outside the web root and out of git.
- User-generated content: feedback is moderated before publication and can be removed
  on request, so the firm controls what is published.

## 5. Not applicable

- **Consumer Protection Act, 2019:** the Supreme Court held in *Bar of Indian Lawyers v.
  D.K. Gandhi* (May 2024) that advocates' services are outside the Act.
- **E-commerce and payment rules:** the site sells nothing and takes no payments.

## Before launch

- [ ] Remove any existing JustDial / Sulekha / Quikr listings
- [ ] Confirm the three Privacy Notice items above; approve the legal pages
- [ ] Supply the pending advocate particulars and firm name (production build blocks until done)
- [ ] Disable the local `demo` admin account
