<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { formatGatheringDate, upcomingGatherings } from '#lib/gatherings.js';
  import { site, venueMapUrl } from '#lib/site.js';
  import groupPhoto from '#lib/assets/gathering-session.jpg?enhanced';
  import CalendarCheck from '@lucide/svelte/icons/calendar-check';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import Clock3 from '@lucide/svelte/icons/clock-3';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Ticket from '@lucide/svelte/icons/ticket';

  const { gatherings } = site;
  const { venue } = gatherings;
  const [next, ...later] = upcomingGatherings(3);

  const expectations = [
    'Meaningful conversations.',
    'Personal growth and reflection.',
    'Interactive activities.',
    'Opportunities to connect with others.',
    'Practical takeaways to apply to everyday life.'
  ];
</script>

<section id="monthly-gatherings" class="bg-brand-cream">
  <div class="mx-auto max-w-5xl px-5 py-14">
    <p class="font-bold tracking-widest text-brand-burgundy uppercase">The Change Series</p>
    <h2 class="mt-1 font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">
      Monthly In-Person Gatherings
    </h2>
    <div class="mt-5 mb-8 h-[3px] w-24 bg-brand-gold"></div>

    <div class="grid gap-10 md:grid-cols-[1fr_380px]">
      <div class="text-base leading-relaxed md:text-lg">
        <p class="font-serif text-xl font-bold md:text-2xl">
          Join us every third Saturday of the month at {venue.name} in {venue.city}, Florida.
        </p>
        <p class="mt-4">
          Each gathering features a new topic, guided conversation, and interactive activity.
        </p>

        <h3 class="mt-8 font-serif text-xl font-bold text-brand-burgundy md:text-2xl">
          What to expect
        </h3>
        <ul class="mt-4 space-y-3">
          {#each expectations as item (item)}
            <li class="flex items-start gap-3">
              <CircleCheck class="mt-1 size-5 shrink-0 text-brand-burgundy" aria-hidden="true" />
              {item}
            </li>
          {/each}
        </ul>

        <p class="mt-8 font-serif text-xl">
          <span class="font-bold text-brand-burgundy">Investment:</span>
          ${gatherings.price} per gathering.
        </p>

        <div class="mt-8 flex flex-col gap-4 sm:flex-row">
          {#if gatherings.paymentUrl}
            <Button
              href={gatherings.paymentUrl}
              target="_blank"
              rel="noopener"
              variant="brand"
              size="pill"
            >
              <Ticket aria-hidden="true" />
              Reserve Your Spot, ${gatherings.price}
            </Button>
          {/if}
          <Button
            href="?interest=monthly#contact"
            variant={gatherings.paymentUrl ? 'brand-outline' : 'brand'}
            size="pill"
          >
            <CalendarCheck aria-hidden="true" />
            I’m Interested in Attending
          </Button>
        </div>
      </div>

      <aside class="space-y-5">
        <div>
          <enhanced:img
            src={groupPhoto}
            alt="A Conversations with Shantay session: a small group in conversation around a table"
            sizes="(min-width: 768px) 380px, 100vw"
            class="h-auto w-full rounded-lg shadow-md"
          />
        </div>

        <div class="rounded-2xl border-2 border-brand-gold bg-card p-5">
          <h3 class="flex items-center gap-2 font-serif text-lg font-bold text-brand-burgundy">
            <CalendarDays class="size-5" aria-hidden="true" /> Next gathering
          </h3>
          <p class="mt-2 text-lg font-bold">
            <time datetime={next}>{formatGatheringDate(next)}</time>
          </p>
          {#if gatherings.time}
            <p class="mt-1 flex items-center gap-2">
              <Clock3 class="size-4 text-brand-burgundy" aria-hidden="true" />
              {gatherings.time}
            </p>
          {/if}
          {#if later.length}
            <p class="mt-3 text-sm text-muted-foreground">
              Then:
              {#each later as date, i (date)}
                <time datetime={date}>
                  {formatGatheringDate(date).replace(/^Saturday, /, '')}
                </time>{i < later.length - 1 ? ' and ' : '.'}
              {/each}
            </p>
          {/if}
        </div>

        <div class="rounded-2xl border-2 border-brand-gold bg-card p-5">
          <h3 class="flex items-center gap-2 font-serif text-lg font-bold text-brand-burgundy">
            <MapPin class="size-5" aria-hidden="true" /> Location
          </h3>
          <address class="mt-2 not-italic">
            <span class="font-bold">{venue.name}</span><br />
            {venue.street}<br />
            {venue.city}, {venue.state}
            {venue.postalCode}
          </address>
          <a
            href={venueMapUrl()}
            target="_blank"
            rel="noopener"
            class="mt-3 inline-block font-bold text-brand-burgundy underline underline-offset-4"
          >
            Get directions
          </a>
        </div>
      </aside>
    </div>
  </div>
</section>
