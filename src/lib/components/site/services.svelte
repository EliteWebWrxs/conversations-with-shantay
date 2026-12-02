<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import Brain from '@lucide/svelte/icons/brain';
  import CheckCheck from '@lucide/svelte/icons/check-check';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import HandFist from '@lucide/svelte/icons/hand-fist';
  import HandHeart from '@lucide/svelte/icons/hand-heart';
  import Handshake from '@lucide/svelte/icons/handshake';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import UserCheck from '@lucide/svelte/icons/user-check';

  const services = [
    {
      icon: MapPin,
      title: 'Goal Clarity and Vision Mapping',
      body: "We'll identify your true goals and create a vision for your future, aligning them with your values and passions through guided conversations. You'll have a clear roadmap, fully understanding what you want to achieve and why it matters to you."
    },
    {
      icon: Brain,
      title: 'Mindset Shifts and Confidence Building',
      body: "Together, we'll uncover and shift the limiting beliefs holding you back, replacing self-doubt with empowering thoughts. You'll build confidence, feel more resilient, and approach your goals with positivity and certainty."
    },
    {
      icon: ClipboardCheck,
      title: 'Personalized Action Planning',
      body: "We'll create a customized, step-by-step plan based on your lifestyle, strengths, and constraints, breaking down your goals into manageable actions. This will give you a sense of control and motivation to start taking tangible steps toward your goals."
    },
    {
      icon: Handshake,
      title: 'Accountability Partnership',
      body: "Through ongoing check-ins and support, I'll hold you accountable for your progress. You'll build consistency, stay motivated, and overcome challenges while maintaining your commitment to long-term goals."
    },
    {
      icon: CheckCheck,
      title: 'Habit Formation and Lifestyle Design',
      body: "We'll design a lifestyle aligned with your ambitions, focusing on sustainable habits rather than quick fixes. As you implement lasting changes, you'll build routines that support your growth and help maintain balance in your life."
    },
    {
      icon: HandFist,
      title: 'Resilience and Adaptability Coaching',
      body: 'I will help you develop resilience and adaptability, equipping you with techniques to handle setbacks and stay grounded during challenges. You’ll become more flexible in navigating life’s uncertainties without losing sight of your goals.'
    },
    {
      icon: UserCheck,
      title: 'Self-Reflection and Self-Awareness Development',
      body: "By exploring your values, beliefs, and inner motivations, we’ll deepen your self-awareness. You'll gain a better understanding of yourself, making it easier to make authentic choices that align with your identity."
    },
    {
      icon: HandHeart,
      title: 'Life Transitions and Purpose Coaching',
      body: 'During life transitions, I’ll help you redefine your purpose and navigate uncertainty with clarity and confidence. You’ll emerge from these changes feeling more secure and purposeful, with a clearer sense of direction.'
    }
  ];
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
