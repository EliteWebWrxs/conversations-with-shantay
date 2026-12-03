<script lang="ts">
  import { site } from '#lib/site.js';
  import portrait from '#lib/assets/shantay-portrait.png?enhanced';
</script>

<!-- DRAFT copy, pending Shantay's approval: built only from facts in her earlier site copy. -->
<section id="about" class="bg-brand-cream">
  <div
    class="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 text-base leading-relaxed md:grid-cols-[340px_1fr] md:text-[1.0625rem]"
  >
    <enhanced:img
      src={portrait}
      alt="Portrait of {site.author}, {site.credentials}"
      sizes="(min-width: 768px) 340px, 100vw"
      class="mx-auto aspect-square w-full max-w-sm rounded-full border-4 border-brand-gold object-cover"
    />

    <div>
      <h2 class="font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">About Shantay</h2>
      <p class="mt-3 font-serif text-xl font-bold">{site.author}, {site.credentials}</p>
      <p class="text-muted-foreground">{site.jobTitle}</p>
      <div class="mt-5 mb-6 h-[3px] w-24 bg-brand-gold"></div>

      <div class="space-y-5">
        <p>
          Shantay holds a Master of Social Work and spent 12 years practicing therapy, helping
          people work through challenges and find stability.
        </p>
        <p>
          Along the way, she discovered a deeper passion: helping people move beyond coping and into
          intentional growth, building confidence, pursuing their goals, and creating lives that
          feel meaningful.
        </p>
        <p>
          Her approach centers on creating a safe, non-judgmental space where people can explore
          their thoughts, overcome obstacles, and develop practical steps toward what matters most
          to them.
        </p>
        <p>
          Conversations with Shantay grew from that passion. Her vision is to create spaces where
          honest conversation, reflection, and learning open the door to real and lasting change.
        </p>
      </div>
    </div>
  </div>
</section>
