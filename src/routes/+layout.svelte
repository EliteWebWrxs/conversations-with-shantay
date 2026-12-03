<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import { upcomingGatherings } from '#lib/gatherings.js';
  import { site, siteOrigin, socialLinks, venueAddress } from '#lib/site.js';

  let { children } = $props();

  const origin = $derived(siteOrigin(page.url.origin));
  const canonical = $derived(origin + page.url.pathname);
  const ogImage = $derived(origin + site.ogImage.path);

  // Structured data (schema.org): the organization, its founder, the site and upcoming gatherings.
  const jsonLd = $derived.by(() => {
    const sameAs = socialLinks.map((profile) => profile.url);
    const org = `${origin}/#organization`;
    const person = `${origin}/#shantay`;
    const { gatherings, serviceArea } = site;
    const { venue } = gatherings;
    const place = {
      '@type': 'Place',
      name: venue.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: venue.street,
        addressLocality: venue.city,
        addressRegion: venue.state,
        postalCode: venue.postalCode,
        addressCountry: 'US'
      }
    };
    const events = upcomingGatherings(3).map((date) => ({
      '@type': 'Event',
      '@id': `${origin}/#gathering-${date}`,
      name: 'The Change Series: Monthly Gathering',
      description: `A monthly personal growth gathering with a new topic, guided conversation and interactive activity, at ${venue.name}, ${venueAddress()}.`,
      startDate: date,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: place,
      image: ogImage,
      url: `${origin}/#monthly-gatherings`,
      organizer: { '@id': org },
      performer: { '@id': person },
      offers: {
        '@type': 'Offer',
        price: gatherings.price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: gatherings.paymentUrl || `${origin}/#monthly-gatherings`
      }
    }));
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': org,
          name: site.name,
          legalName: site.legalName,
          description: site.description,
          slogan: site.tagline,
          url: `${origin}/`,
          image: ogImage,
          logo: `${origin}/icon-512.png`,
          founder: { '@id': person },
          sameAs,
          areaServed: [
            { '@type': 'Place', name: `${serviceArea.region}, ${serviceArea.state}` },
            ...serviceArea.cities.map((city) => ({
              '@type': 'City',
              name: city,
              containedInPlace: { '@type': 'State', name: serviceArea.state }
            }))
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'The Change Series',
            itemListElement: [
              {
                '@type': 'Offer',
                price: gatherings.price,
                priceCurrency: 'USD',
                itemOffered: {
                  '@type': 'Service',
                  name: 'The Change Series: Monthly In-Person Gatherings',
                  description: `${gatherings.schedule} at ${venue.name}, ${venueAddress()}.`,
                  provider: { '@id': org }
                }
              },
              {
                '@type': 'Offer',
                price: site.virtual.price,
                priceCurrency: 'USD',
                availability: 'https://schema.org/PreOrder',
                itemOffered: {
                  '@type': 'Service',
                  name: 'The Change Series: Eight-Week Virtual Experience',
                  description:
                    'An upcoming eight-week virtual personal growth program with video lessons, a workbook, reflection exercises, group conversations and accountability.',
                  provider: { '@id': org }
                }
              }
            ]
          }
        },
        {
          '@type': 'Person',
          '@id': person,
          name: site.author,
          honorificSuffix: site.credentials,
          hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'Master of Social Work (MSW)'
          },
          jobTitle: site.jobTitle,
          worksFor: { '@id': org },
          sameAs,
          url: `${origin}/#about`
        },
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          name: site.name,
          url: `${origin}/`,
          inLanguage: 'en',
          publisher: { '@id': org }
        },
        ...events
      ]
    };
    // Escape "<" so the JSON can never close the script tag early.
    return JSON.stringify(data).replace(/</g, '\\u003c');
  });
</script>

<svelte:head>
  <title>{site.title}</title>
  <meta name="description" content={site.description} />
  <meta name="author" content={site.author} />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content={site.themeColor} />
  <link rel="canonical" href={canonical} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={site.name} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={site.title} />
  <meta property="og:description" content={site.description} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content={String(site.ogImage.width)} />
  <meta property="og:image:height" content={String(site.ogImage.height)} />
  <meta property="og:image:alt" content={site.ogImage.alt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={site.title} />
  <meta name="twitter:description" content={site.description} />
  <meta name="twitter:image" content={ogImage} />
  <meta name="twitter:image:alt" content={site.ogImage.alt} />

  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

{@render children()}
