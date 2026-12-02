<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import helpPhoto from '#lib/assets/how-i-can-help.png?enhanced';
</script>

<section class="bg-secondary">
  <div class="mx-auto grid max-w-5xl items-center gap-6 px-5 py-10 md:grid-cols-2">
    <enhanced:img
      src={helpPhoto}
      alt="A group of friends laughing together"
      sizes="(min-width: 768px) 500px, 100vw"
      class="aspect-video w-full object-cover"
    />

    <div>
      <h2 class="font-serif text-3xl font-bold uppercase md:text-[2rem]">How I Can Help</h2>
      <Separator class="mt-5 mb-8 h-[3px]! w-3/4! bg-brand-orange" />
      <p class="text-base leading-relaxed md:text-lg">
        I offer personalized coaching services designed to empower you through each step of your
        growth journey. Whether you’re looking to clarify your goals, overcome self-doubt, develop
        lasting habits, or navigate a major life change, I’m here to guide you.
      </p>
    </div>
  </div>
</section>
