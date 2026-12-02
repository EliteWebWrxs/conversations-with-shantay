<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { services } from '#lib/services.js';
</script>

<section class="mx-auto max-w-5xl px-5 py-10">
  <h2 class="text-center font-serif text-2xl leading-snug text-balance md:text-[1.75rem]">
    My services include one-on-one sessions, group workshops, progress check-ins, and online
    resources to ensure you stay engaged and motivated.
  </h2>

  <div class="mt-8 grid gap-5 md:grid-cols-2">
    {#each services as service (service.title)}
      <Card.Root class="gap-3 rounded-2xl py-4 ring-1 ring-brand-orange">
        <Card.Header class="px-5">
          <Card.Title class="font-serif text-lg font-bold md:text-xl">
            <service.icon class="-mt-1 mr-1 inline size-5 text-brand-orange" aria-hidden="true" />
            {service.title}
          </Card.Title>
        </Card.Header>
        <Card.Content class="px-5 text-[0.95rem] leading-relaxed">
          {service.body}
        </Card.Content>
      </Card.Root>
    {/each}
  </div>
</section>
