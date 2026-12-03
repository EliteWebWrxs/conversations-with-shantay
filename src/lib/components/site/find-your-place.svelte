<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ClipboardList from '@lucide/svelte/icons/clipboard-list';
</script>

<section class="bg-brand-burgundy text-brand-ivory">
  <div class="mx-auto max-w-4xl px-5 py-14 text-center">
    <h2 class="font-serif text-3xl font-bold md:text-4xl">Find Your Place in the Conversation.</h2>
    <div class="mx-auto mt-5 mb-6 h-[3px] w-24 bg-brand-gold"></div>
    <p class="mx-auto max-w-2xl text-lg leading-relaxed text-balance md:text-xl">
      Explore our monthly gatherings or express interest in the upcoming eight-week virtual Change
      Series.
    </p>
    <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
