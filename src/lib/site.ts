export const site = {
  name: 'Conversations with Shantay',
  legalName: 'Conversations with Shantay, LLC',
  /** Browser tab / search result title (aim for under ~60 characters). */
  title: 'Conversations with Shantay | The Change Series, Apollo Beach',
  /** Search result snippet (aim for 120 to 160 characters). */
  description:
    'Monthly personal growth gatherings in Apollo Beach, FL, plus an upcoming eight-week virtual experience, with Shantay M. Glover, MSW.',
  /** The brand's overall message. */
  tagline: 'Conversations • Change • Possibilities',
  author: 'Shantay M. Glover',
  credentials: 'MSW',
  /** Where contact/interest form submissions are delivered (CONTACT_TO_EMAIL overrides it). */
  contactEmail: 'shantayglover@att.net',
  jobTitle: 'Founder, Conversations with Shantay',
  /** Social profiles: linked in the footer and listed in the structured data. Empty URLs are skipped. */
  social: [
    {
      name: 'Instagram',
      handle: '@shantayconversation',
      url: 'https://www.instagram.com/shantayconversation/'
    },
    { name: 'TikTok', handle: '@shantayglover2', url: 'https://www.tiktok.com/@shantayglover2' },
    {
      name: 'Facebook',
      handle: 'shantayconversation',
      url: 'https://www.facebook.com/shantayconversation'
    }
  ],
  /**
   * Testimonials shown in the "Kind Words" section. Add more objects to show more.
   * Use a first name and last initial unless the person has agreed to their full name.
   */
  testimonials: [
    {
      quote: [
        'Thank you for all of your support you have given me on my journey to becoming “an after”!',
        'When you think, “I can’t,” look at me and remember, “Yes, you can.”',
        'I believe in you!'
      ],
      name: 'Karen M.',
      date: 'August 2008'
    }
  ],
  /** Monthly in-person gatherings of The Change Series: the primary offering. */
  gatherings: {
    schedule: 'Every third Saturday of the month',
    /** Start and end time, e.g. '10:00 AM to 12:00 PM'. Shown on the page when set. */
    time: '',
    price: 20,
    venue: {
      name: 'Ridley at Waterset',
      street: '6350 Union Station Court',
      city: 'Apollo Beach',
      state: 'FL',
      postalCode: '33572'
    },
    /**
     * Optional payment link (e.g. a Stripe Payment Link for $20). When set, a "Reserve Your Spot"
     * button appears in the Monthly Gatherings section. Leave empty to collect interest only.
     */
    paymentUrl: ''
  },
  /** The eight-week virtual experience: upcoming, interest list only (no payment or enrollment). */
  virtual: {
    price: 197,
    weeks: 8
  },
  /** Where people come from: shown in the footer and listed in the structured data. */
  serviceArea: {
    region: 'Tampa Bay Area',
    cities: ['Apollo Beach', 'Riverview', 'Ruskin', 'Brandon', 'Tampa'],
    state: 'Florida'
  },
  /**
   * The production origin, e.g. 'https://www.example.com' (no trailing slash). Used for the
   * canonical URL, Open Graph URLs, sitemap and robots.txt. When empty, the origin of the current
   * request is used instead.
   */
  url: 'https://conversationswithshantay.com',
  ogImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Shantay M. Glover beside the Conversations with Shantay logo'
  },
  themeColor: '#791233'
};

/** Social profiles that have a URL. */
export const socialLinks = site.social.filter((profile) => profile.url);

/** Sections of the page, in order: drives the header navigation. */
export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About Shantay', href: '#about' },
  { label: 'The Change Series', href: '#change-series' },
  { label: 'Monthly Gatherings', href: '#monthly-gatherings' },
  { label: 'Eight-Week Experience', href: '#eight-week' },
  { label: 'Contact', href: '#contact' }
];

/** The interest options on the contact form. `?interest=<value>#contact` preselects one. */
export const interestOptions = [
  { value: 'monthly', label: 'Monthly gatherings' },
  { value: 'eight-week', label: 'The eight-week virtual experience' },
  { value: 'both', label: 'Both' }
] as const;

export type Interest = (typeof interestOptions)[number]['value'];

/** The venue address on one line. */
export function venueAddress(): string {
  const v = site.gatherings.venue;
  return `${v.street}, ${v.city}, ${v.state} ${v.postalCode}`;
}

/** Google Maps link for the venue. */
export function venueMapUrl(): string {
  const query = `${site.gatherings.venue.name}, ${venueAddress()}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** The site's origin: the configured production URL, or the given request origin as fallback. */
export function siteOrigin(requestOrigin: string): string {
  return (site.url || requestOrigin).replace(/\/$/, '');
}
