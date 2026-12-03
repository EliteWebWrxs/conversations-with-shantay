<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ClipboardList from '@lucide/svelte/icons/clipboard-list';
  import { site } from '#lib/site.js';
  import heroCafe from '#lib/assets/hero-cafe.png?enhanced';
  import MapPin from '@lucide/svelte/icons/map-pin';
</script>

<section id="top" class="relative isolate overflow-hidden bg-brand-burgundy-dark">
  <enhanced:img
    src={heroCafe}
    alt=""
    sizes="100vw"
    fetchpriority="high"
    class="absolute inset-0 -z-10 size-full object-cover opacity-30"
  />

  <div
    class="mx-auto flex max-w-5xl flex-col items-center px-5 py-16 text-center text-brand-ivory md:py-24"
  >
    <p class="font-serif text-lg tracking-widest text-brand-gold uppercase md:text-xl">
      {site.tagline}
    </p>
    <h1 class="mt-4 font-serif text-4xl leading-tight font-bold text-balance md:text-5xl">
      Take the First Step Toward the Life You Desire
    </h1>
    <p class="mt-4 max-w-2xl text-lg leading-snug text-balance md:text-xl">
      The Change Series: monthly personal growth gatherings and an upcoming eight-week virtual
      experience.
    </p>
    <p class="mt-4 flex items-center gap-1.5 text-sm font-bold tracking-wide md:text-base">
      <MapPin class="size-4 text-brand-gold" aria-hidden="true" />
      Monthly gatherings in {site.gatherings.venue.city}, {site.gatherings.venue.state}
    </p>

    <div class="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
      <Button href="#monthly-gatherings" variant="brand-light" size="pill">
        <CalendarDays aria-hidden="true" />
        Explore Monthly Gatherings
      </Button>
      <Button href="?interest=eight-week#contact" variant="brand-outline-light" size="pill">
        <ClipboardList aria-hidden="true" />
        Join the Eight-Week Interest List
      </Button>
    </div>
  </div>
</section>
