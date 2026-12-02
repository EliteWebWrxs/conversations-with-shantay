<script lang="ts">
  import { site } from '#lib/site.js';

  // Calendly inline embed: hide its cookie banner and use the brand orange for buttons/links.
  function calendlyEmbed(link: string): string {
    if (!link) return '';
    const url = new URL(link);
    url.searchParams.set('hide_gdpr_banner', '1');
    url.searchParams.set('primary_color', site.themeColor.replace('#', ''));
    return url.href;
  }
  const embedUrl = calendlyEmbed(site.bookingUrl);
</script>

<section id="book" class="mx-auto max-w-5xl scroll-mt-4 px-5 py-10 text-center">
  <h2 class="font-serif text-3xl font-bold text-brand-orange md:text-[2.125rem]">
    Book a Complimentary Discovery Call
  </h2>
  <p class="mt-3 font-serif text-xl leading-snug text-balance md:text-2xl">
    We’ll explore how my coaching can support your growth, build your confidence,
    <br class="hidden md:block" />and help you achieve your goals.
  </p>
  <p class="mt-3 text-base">
    Based in the Tampa Bay area, with sessions available online wherever you are.
  </p>

  {#if embedUrl}
    <iframe
      src={embedUrl}
      title="Book a discovery call with Shantay"
      class="mt-8 h-[1050px] w-full border-0 md:h-[720px]"
      loading="lazy"
    ></iframe>
    <p class="mt-4 text-sm">
      Calendar not loading?
      <a href={site.bookingUrl} target="_blank" rel="noopener" class="underline">
        Book on Calendly instead
      </a>.
    </p>
  {/if}
</section>
