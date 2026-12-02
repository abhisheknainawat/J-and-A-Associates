/**
 * Firm details — the single source for name, address, phone and email (NAP).
 * Every value here comes from the firm's current website (jandaassociates.in,
 * as published on 30 Nov 2026). `null` means the partners have not supplied it
 * yet: review builds show a "To confirm" marker, production builds refuse to
 * finish until it is filled in.
 */
export const site = {
  /** Shown everywhere. The brief says "Janda & Associates"; the live site says this. */
  name: 'J and A Associates',
  /** Flip to true once the partners confirm the registered name. */
  nameConfirmed: false,

  descriptor: 'Advocates · Indore',
  description:
    'J and A Associates is a law firm in Vijay Nagar, Indore, practising in criminal, family, civil, property and commercial litigation, and in legal documentation and advisory work.',
  url: 'https://jandaassociates.in',

  address: {
    line1: 'Plot No. 27, 5th Floor, Gravity Mall',
    line2: 'Mechanic Nagar Extension, Scheme No. 54',
    locality: 'Vijay Nagar',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pin: '452010',
    country: 'IN',
  },
  phone: { display: '+91 74899 92968', e164: '+917489992968' },
  email: 'info@jandaassociates.in',
  /** Second address published in the old website's footer */
  emailAlt: 'jandaassociates2023@gmail.com',
  whatsapp: '917489992968',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gravity+Mall+Vijay+Nagar+Indore',
  /** Exact map pin of the office (copy from the firm's verified Google Business Profile). */
  geo: null as null | { lat: number; lng: number },

  /** e.g. [{ days: 'Monday – Friday', time: '10:00 – 18:00' }] */
  hours: null as null | { days: string; time: string }[],
  /** e.g. 'Please call ahead to arrange a meeting.' */
  appointments: null as null | string,
  established: null as null | string,
  /** Courts and tribunals where the advocates regularly appear. */
  courts: null as null | string[],
  languages: null as null | string[],

  /**
   * Endpoint for the internship form (e.g. a serverless function). Empty = the
   * Careers page asks applicants to email instead. Decided with hosting.
   */
  internshipFormEndpoint: '',

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/101493527/' },
    { label: 'Instagram', href: 'https://www.instagram.com/j_and_a_associates/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@JandAassociates' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61555374613166' },
  ],
} as const;

export const isReview = import.meta.env.DEV || import.meta.env.PUBLIC_REVIEW === 'true';

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Practice areas', href: '/practice-areas' },
  { label: 'People', href: '/people' },
  { label: 'FAQ', href: '/faq' },
] as const;
