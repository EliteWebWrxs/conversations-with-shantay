<script lang="ts">
  import { site } from '#lib/site.js';
</script>

<section id="book" class="mx-auto max-w-5xl scroll-mt-4 px-5 py-10 text-center">
  <h2 class="font-serif text-3xl font-bold text-brand-orange md:text-[2.125rem]">
    Book a Complimentary Discovery Call
  </h2>
  <p class="mt-3 font-serif text-xl leading-snug text-balance md:text-2xl">
    We’ll explore how my coaching can support your growth, build your confidence,
    <br class="hidden md:block" />and help you achieve your goals.
  </p>

  {#if site.bookingEmbedUrl}
    <iframe
      src={site.bookingEmbedUrl}
      title="Book a discovery call with Shantay"
      class="mt-8 h-[720px] w-full border-0"
      loading="lazy"
    ></iframe>
  {/if}
</section>
