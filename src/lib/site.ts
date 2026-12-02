export const site = {
  name: 'Conversations with Shantay',
  legalName: 'Conversations with Shantay, LLC',
  /** Browser tab / search result title (aim for under ~60 characters). */
  title: 'Life & Wellness Coaching | Conversations with Shantay',
  /** Search result snippet (aim for 120–160 characters). */
  description:
    'Life coaching with Shantay Glover, backed by 12 years of therapy practice. Gain clarity, build confidence and create lasting change. Book a free call.',
  tagline: 'Create Lasting Change with Personalized Coaching and Support',
  author: 'Shantay Glover',
  jobTitle: 'Wellness & Health Life Coach',
  /**
   * The production origin, e.g. 'https://www.example.com' (no trailing slash). Used for the
   * canonical URL, Open Graph URLs, sitemap and robots.txt. When empty, the origin of the current
   * request is used instead.
   */
  url: 'https://conversationswithshantay.com',
  ogImage: { path: '/og-image.jpg', width: 1299, height: 844, alt: 'Conversations with Shantay' },
  themeColor: '#ffa500',
  /**
   * Booking calendar embed (e.g. a LeadConnector / GoHighLevel booking widget URL like
   * https://api.leadconnectorhq.com/widget/booking/<calendarId>). The original page used a
   * "Test Calendar" placeholder whose public widget no longer resolves, so this is empty until
   * the real calendar is published. When set, the calendar renders in the booking section.
   */
  bookingEmbedUrl: ''
};

/** The site's origin: the configured production URL, or the given request origin as fallback. */
export function siteOrigin(requestOrigin: string): string {
  return (site.url || requestOrigin).replace(/\/$/, '');
}
