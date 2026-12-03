<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { site } from '#lib/site.js';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import ClipboardList from '@lucide/svelte/icons/clipboard-list';

  const { virtual } = site;

  const includes = [
    'Educational video lessons',
    'A participant workbook',
    'Reflection exercises',
    'Group conversations',
    'Accountability opportunities'
  ];
</script>

<section id="eight-week" class="mx-auto max-w-5xl px-5 py-14">
  <div class="rounded-3xl border-2 border-brand-gold bg-card p-6 md:p-10">
    <span
      class="inline-block rounded-full bg-brand-burgundy px-3 py-1 text-sm font-bold tracking-wider text-brand-ivory uppercase"
    >
      Coming soon
    </span>
    <h2 class="mt-4 font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">
      The Eight-Week Virtual Experience
    </h2>
    <div class="mt-5 mb-8 h-[3px] w-24 bg-brand-gold"></div>

    <div class="grid gap-10 text-base leading-relaxed md:grid-cols-2 md:text-lg">
      <div>
        <p>
          For individuals who desire a more structured personal growth experience, an eight-week
          virtual program will also be offered.
        </p>
        <p class="mt-6 font-serif text-xl">
          <span class="font-bold text-brand-burgundy">Investment:</span>
          ${virtual.price}.
        </p>
      </div>

      <div>
        <h3 class="font-serif text-xl font-bold text-brand-burgundy md:text-2xl">
          The experience will include
        </h3>
        <ul class="mt-4 space-y-3">
          {#each includes as item (item)}
            <li class="flex items-start gap-3">
              <CircleCheck class="mt-1 size-5 shrink-0 text-brand-burgundy" aria-hidden="true" />
              {item}
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <Button href="?interest=eight-week#contact" variant="brand" size="pill" class="mt-8">
      <ClipboardList aria-hidden="true" />
      Join the Eight-Week Interest List
    </Button>
  </div>
</section>
