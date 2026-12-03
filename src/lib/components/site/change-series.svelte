<script lang="ts">
  import { site } from '#lib/site.js';
  import groupPhoto from '#lib/assets/gathering-group.jpg?enhanced';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import Compass from '@lucide/svelte/icons/compass';
  import Eye from '@lucide/svelte/icons/eye';
  import MessagesSquare from '@lucide/svelte/icons/messages-square';
  import Repeat2 from '@lucide/svelte/icons/repeat-2';
  import Sprout from '@lucide/svelte/icons/sprout';
  import Target from '@lucide/svelte/icons/target';
  import Video from '@lucide/svelte/icons/video';

  const benefits = [
    { icon: Eye, title: 'Clarity and Self-Awareness' },
    { icon: Sprout, title: 'Personal Growth and Development' },
    { icon: Compass, title: 'Confidence and Intentional Choices' },
    { icon: Target, title: 'Goal Setting and Action Planning' },
    { icon: Repeat2, title: 'Building Consistency' },
    { icon: MessagesSquare, title: 'Meaningful Conversations and Community Connection' }
  ];

  const ways = [
    {
      icon: CalendarDays,
      title: 'Monthly In-Person Gatherings',
      detail: `${site.gatherings.schedule} in ${site.gatherings.venue.city}, ${site.gatherings.venue.state}. $${site.gatherings.price} per gathering.`,
      href: '#monthly-gatherings',
      cta: 'Explore Monthly Gatherings'
    },
    {
      icon: Video,
      title: 'The Eight-Week Virtual Experience',
      detail: `Coming soon. A structured ${site.virtual.weeks}-week program online. $${site.virtual.price}.`,
      href: '#eight-week',
      cta: 'Learn About the Eight-Week Experience'
    }
  ];
</script>

<section id="change-series" class="mx-auto max-w-5xl px-5 py-14">
  <div class="grid items-center gap-10 md:grid-cols-2">
    <div>
      <h2
        class="font-serif text-3xl font-bold tracking-wide text-brand-burgundy uppercase md:text-4xl"
      >
        The Change Series
      </h2>
      <div class="mt-5 mb-6 h-[3px] w-24 bg-brand-gold"></div>
      <p class="font-serif text-xl leading-snug font-bold md:text-2xl">
        Conversations That Inspire Growth. Experiences That Encourage Change.
      </p>
      <p class="mt-5 leading-relaxed md:text-lg">
        The Change Series is an ongoing personal growth experience designed to encourage meaningful
        conversations, self-awareness, reflection, and intentional change.
      </p>
      <p class="mt-4 leading-relaxed md:text-lg">
        Each month, we explore a different topic through guided conversations, interactive
        activities, and opportunities to connect with others.
      </p>
    </div>
    <enhanced:img
      src={groupPhoto}
      alt="A group of women smiling together at a Conversations with Shantay gathering"
      sizes="(min-width: 768px) 500px, 100vw"
      class="h-auto w-full rounded-lg shadow-md"
    />
  </div>

  <h3 class="mt-14 text-center font-serif text-2xl font-bold text-brand-burgundy md:text-3xl">
    There are two ways to participate
  </h3>
  <div class="mt-6 grid gap-5 md:grid-cols-2">
    {#each ways as way (way.title)}
      <a
        href={way.href}
        class="group flex flex-col rounded-2xl border-2 border-brand-gold bg-card p-6 transition-shadow hover:shadow-lg"
      >
        <way.icon class="size-8 text-brand-burgundy" aria-hidden="true" />
        <span class="mt-3 font-serif text-xl font-bold text-brand-burgundy md:text-2xl">
          {way.title}
        </span>
        <span class="mt-2 leading-relaxed">{way.detail}</span>
        <span class="mt-4 font-bold text-brand-burgundy underline-offset-4 group-hover:underline">
          {way.cta} →
        </span>
      </a>
    {/each}
  </div>

  <h3 class="mt-14 text-center font-serif text-2xl font-bold text-brand-burgundy md:text-3xl">
    What You’ll Experience
  </h3>
  <ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each benefits as benefit (benefit.title)}
      <li class="flex items-center gap-4 rounded-2xl bg-brand-cream px-5 py-5">
        <span class="grid size-12 shrink-0 place-items-center rounded-full bg-brand-burgundy">
          <benefit.icon class="size-6 text-brand-gold" aria-hidden="true" />
        </span>
        <span class="font-serif text-lg leading-snug font-bold">{benefit.title}</span>
      </li>
    {/each}
  </ul>
</section>
