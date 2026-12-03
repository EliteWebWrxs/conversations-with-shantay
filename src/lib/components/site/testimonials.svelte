<script lang="ts">
  import { site } from '#lib/site.js';
  import Quote from '@lucide/svelte/icons/quote';
</script>

{#if site.testimonials.length}
  <section id="kind-words" class="mx-auto max-w-4xl px-5 py-14">
    <h2 class="text-center font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">
      Kind Words
    </h2>
    <div class="mx-auto mt-5 mb-8 h-[3px] w-24 bg-brand-gold"></div>

    <div class="space-y-6">
      {#each site.testimonials as testimonial (testimonial.name + testimonial.date)}
        <figure
          class="relative rounded-3xl border-2 border-brand-gold bg-card px-6 py-8 md:px-12 md:py-10"
        >
          <Quote
            class="absolute -top-5 left-6 size-10 rounded-full bg-brand-burgundy p-2 text-brand-gold md:left-12"
            aria-hidden="true"
          />
          <blockquote
            class="space-y-3 text-center font-serif text-xl leading-relaxed text-balance md:text-2xl"
          >
            {#each testimonial.quote as line (line)}
              <p>{line}</p>
            {/each}
          </blockquote>
          <figcaption class="mt-6 text-center">
            <span class="font-bold text-brand-burgundy">{testimonial.name}</span>
            <span class="text-muted-foreground">· {testimonial.date}</span>
          </figcaption>
        </figure>
      {/each}
    </div>
  </section>
{/if}
