<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import portrait from '#lib/assets/shantay-portrait.png?enhanced';
</script>

<section class="mx-auto max-w-5xl px-5 py-10 text-base leading-relaxed md:text-[1.0625rem]">
  <h2 class="font-serif text-xl font-bold md:text-2xl">
    Hi, I’m Shantay, your Wellness &amp; Health Life Coach.
  </h2>
  <Separator class="mt-5 mb-8 h-[3px]! bg-brand-orange" />

  <div class="grid gap-8 md:grid-cols-[1fr_350px] md:items-start">
    <div class="md:order-last">
      <enhanced:img
        src={portrait}
        alt="Shantay Glover"
        sizes="(min-width: 768px) 350px, 100vw"
        class="mx-auto aspect-square w-full max-w-sm object-cover"
      />
    </div>

    <div class="space-y-6">
      <p>I’m passionate about helping others unlock their potential.</p>
      <p>
        My approach is centered around creating a safe, non-judgmental space where clients can
        explore their thoughts, overcome obstacles, and develop actionable steps toward achieving
        meaningful goals. I work with individuals who are eager to make positive changes but may
        feel uncertain about where or how to begin.
      </p>
      <p>
        After 12 years of practicing therapy, I realized I wanted to help clients move from managing
        symptoms or overcoming past difficulties to actively designing and building fulfilling
        lives.
      </p>
      <p>
        This shift often occurs when clients have achieved stability but now seek guidance in
        pursuing their dreams, building confidence, or achieving personal growth beyond coping.
      </p>
    </div>
  </div>

  <p class="mt-6 bg-secondary px-3 py-3 font-bold">
    Through compassionate conversation and targeted guidance, I empower clients to gain clarity,
    build confidence, and foster accountability.
  </p>

  <p class="mt-6">
    Whether you’re looking to advance in your career, improve relationships, or enhance your
    personal well-being, I’m here to help you take that crucial first step. Together, let’s
    transform your aspirations into achievable milestones.
  </p>
</section>
