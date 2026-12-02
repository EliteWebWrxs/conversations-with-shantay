export const site = {
  name: 'Conversations with Shantay',
  legalName: 'Conversations with Shantay, LLC',
  /** Browser tab / search result title (aim for under ~60 characters). */
  title: 'Tampa Bay Coaching & Workshops | Conversations with Shantay',
  /** Search result snippet (aim for 120 to 160 characters). */
  description:
    'Coaching, workshops and consulting in the Tampa Bay area and online with Shantay M. Glover, MSW. Build clarity, confidence and lasting growth.',
  tagline: 'Create Lasting Change with Personalized Coaching and Support',
  author: 'Shantay M. Glover',
  jobTitle: 'Coach and Mentor',
  /** Where clients are served: shown on the page and listed in the structured data. */
  serviceArea: {
    summary: 'Serving the Tampa Bay area and clients everywhere online',
    region: 'Tampa Bay Area',
    cities: ['Tampa', 'St. Petersburg', 'Clearwater', 'Brandon', 'Wesley Chapel'],
    state: 'Florida'
  },
  /**
   * The production origin, e.g. 'https://www.example.com' (no trailing slash). Used for the
   * canonical URL, Open Graph URLs, sitemap and robots.txt. When empty, the origin of the current
   * request is used instead.
   */
  url: 'https://conversationswithshantay.com',
  ogImage: { path: '/og-image.jpg', width: 1299, height: 844, alt: 'Conversations with Shantay' },
  themeColor: '#ffa500',
  /** Calendly event for the free discovery call, embedded in the booking section. */
  bookingUrl: 'https://calendly.com/thegentlereset66/30min'
};

/** The site's origin: the configured production URL, or the given request origin as fallback. */
export function siteOrigin(requestOrigin: string): string {
  return (site.url || requestOrigin).replace(/\/$/, '');
}
