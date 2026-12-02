<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import groupPhoto from '#lib/assets/transformation.png?enhanced';
</script>

<section class="bg-secondary">
  <div class="mx-auto grid max-w-5xl items-center gap-8 px-5 py-10 md:grid-cols-2">
    <div>
      <h2 class="font-serif text-3xl leading-tight font-bold md:text-[2.125rem]">
        Your transformation begins <br class="hidden sm:block" />with a single conversation.
      </h2>
      <Separator class="mt-5 h-[3px]! w-4/5! bg-brand-orange" />
    </div>

    <enhanced:img
      src={groupPhoto}
      alt="A coach leading a small group conversation around a table"
      sizes="(min-width: 768px) 500px, 100vw"
      class="aspect-video w-full object-cover"
    />
  </div>
</section>
