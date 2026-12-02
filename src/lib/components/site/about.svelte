<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import portrait from '#lib/assets/shantay-branded.png?enhanced';
</script>

<section class="mx-auto max-w-5xl px-5 py-10 text-base leading-relaxed md:text-[1.0625rem]">
  <h2 class="font-serif text-xl font-bold md:text-2xl">Hi, I’m Shantay, your Coach and Mentor.</h2>
  <Separator class="mt-5 mb-8 h-[3px]! bg-brand-orange" />

  <div class="grid gap-8 md:grid-cols-[1fr_400px] md:items-start">
    <div class="md:order-last">
      <enhanced:img
        src={portrait}
        alt="Shantay M. Glover in a coral blazer beside the Conversations with Shantay logo. Clarity, Confidence, Consistency. Real Conversations. Personal Growth. Lasting Change."
        sizes="(min-width: 768px) 400px, 100vw"
        class="mx-auto h-auto w-full max-w-md"
      />
    </div>

    <div class="space-y-6">
      <p class="font-serif text-xl leading-snug font-bold text-brand-orange md:text-2xl">
        Conversations that create clarity. Experiences that inspire change.
      </p>
      <p>Welcome to a space where meaningful conversations lead to meaningful growth.</p>
      <p>
        At Conversations with Shantay, we believe that change begins with a conversation, and
        transformation happens when we are willing to reflect, learn, and take intentional steps
        forward.
      </p>
      <p>
        Founded by Shantay M. Glover, MSW, Conversations with Shantay brings together professional
        experience, personal development, and a passion for helping individuals and organizations
        recognize their potential.
      </p>
      <p>
        Through engaging workshops, interactive learning experiences, professional development, and
        organizational consulting, we create opportunities to gain perspective, strengthen
        confidence, and move forward with purpose.
      </p>
    </div>
  </div>

  <p class="mt-6 bg-secondary px-3 py-3 font-bold">
    Because sometimes, one conversation can change your direction.
  </p>

  <p class="mt-6">
    Through meaningful conversations and intentional experiences, we create opportunities for
    individuals and organizations to gain clarity, build confidence, and embrace lasting growth.
  </p>
</section>
