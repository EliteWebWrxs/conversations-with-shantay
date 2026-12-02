<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { site } from '#lib/site.js';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import heroCafe from '#lib/assets/hero-cafe.png?enhanced';
  import logo from '#lib/assets/logo.png?enhanced';
</script>

<section class="relative isolate overflow-hidden bg-brand-slate">
  <enhanced:img
    src={heroCafe}
    alt=""
    sizes="100vw"
    fetchpriority="high"
    class="absolute inset-0 -z-10 size-full object-cover opacity-50"
  />

  <div class="mx-auto flex max-w-5xl flex-col items-center px-5 pt-8 pb-10 text-center text-white">
    <enhanced:img
      src={logo}
      alt="Conversations with Shantay. Make it happen. Let's talk!"
      sizes="160px"
      class="h-auto w-28 md:w-36"
    />

    <h1 class="mt-6 font-serif text-3xl leading-tight font-bold text-balance md:text-[2.5rem]">
      Take the First Step Toward the Life You Desire
    </h1>
    <p class="mt-2 font-serif text-xl leading-snug text-balance md:text-[1.75rem]">
      Create Lasting Change with Personalized Coaching and Support
    </p>
    <p class="mt-3 flex items-center gap-1.5 text-sm font-bold tracking-wide md:text-base">
      <MapPin class="size-4 text-brand-orange" aria-hidden="true" />
      {site.serviceArea.summary}
    </p>

    <Button
      href="#book"
      class="mt-6 h-auto rounded-none border-0 px-6 py-3.5 font-serif text-lg font-normal hover:bg-primary/90 md:text-xl"
    >
      Book A Discovery Call
    </Button>
  </div>
</section>
