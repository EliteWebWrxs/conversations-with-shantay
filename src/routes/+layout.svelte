<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import { services } from '#lib/services.js';
  import { site, siteOrigin } from '#lib/site.js';

  let { children } = $props();

  const origin = $derived(siteOrigin(page.url.origin));
  const canonical = $derived(origin + page.url.pathname);
  const ogImage = $derived(origin + site.ogImage.path);

  // Structured data (schema.org) describing the business, the coach and the site.
  const jsonLd = $derived.by(() => {
    const org = `${origin}/#organization`;
    const person = `${origin}/#shantay`;
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': org,
          name: site.name,
          legalName: site.legalName,
          description: site.description,
          slogan: site.tagline,
          areaServed: [
            { '@type': 'Place', name: `${site.serviceArea.region}, ${site.serviceArea.state}` },
            ...site.serviceArea.cities.map((city) => ({
              '@type': 'City',
              name: city,
              containedInPlace: { '@type': 'State', name: site.serviceArea.state }
            })),
            { '@type': 'Country', name: 'United States' }
          ],
          availableChannel: {
            '@type': 'ServiceChannel',
            name: 'Online sessions',
            serviceUrl: site.bookingUrl
          },
          url: `${origin}/`,
          image: ogImage,
          logo: `${origin}/icon-512.png`,
          founder: { '@id': person },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Life coaching services',
            itemListElement: services.map((service) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: service.title,
                description: service.body,
                serviceType: 'Life coaching',
                provider: { '@id': org }
              }
            }))
          }
        },
        {
          '@type': 'Person',
          '@id': person,
          name: site.author,
          honorificSuffix: 'MSW',
          jobTitle: site.jobTitle,
          worksFor: { '@id': org },
          url: `${origin}/`
        },
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          name: site.name,
          url: `${origin}/`,
          inLanguage: 'en',
          publisher: { '@id': org }
        }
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
