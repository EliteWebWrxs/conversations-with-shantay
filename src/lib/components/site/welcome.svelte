<script lang="ts">
  import branded from '#lib/assets/shantay-branded.png?enhanced';
</script>

<section
  id="welcome"
  class="mx-auto max-w-5xl px-5 py-14 text-base leading-relaxed md:text-[1.0625rem]"
>
  <h2 class="font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">
    Welcome to Conversations with Shantay.
  </h2>
  <div class="mt-5 mb-8 h-[3px] w-24 bg-brand-gold"></div>

  <div class="grid gap-10 md:grid-cols-[1fr_400px] md:items-start">
    <div class="md:order-last">
      <enhanced:img
        src={branded}
        alt="Shantay M. Glover in a coral blazer beside the Conversations with Shantay logo. Clarity, Confidence, Consistency. Real Conversations. Personal Growth. Lasting Change."
        sizes="(min-width: 768px) 400px, 100vw"
        class="mx-auto h-auto w-full max-w-md shadow-md"
      />
    </div>

    <div class="space-y-6">
      <p class="font-serif text-xl leading-snug font-bold text-brand-burgundy md:text-2xl">
        Conversations That Create Clarity. Experiences That Inspire Change.
      </p>
      <p>Welcome to a space where meaningful conversations lead to meaningful growth.</p>
      <p>
        At Conversations with Shantay, we believe that change begins with a conversation, and
        transformation happens when we are willing to reflect, learn, and take intentional steps
        forward.
      </p>
      <p>
        Founded by Shantay M. Glover, MSW, Conversations with Shantay brings together professional
        experience, personal development, and a passion for helping individuals recognize their
        potential.
      </p>
      <p>
        Through engaging workshops, interactive learning experiences, and meaningful conversations,
        we create opportunities to gain perspective, strengthen confidence, and move forward with
        purpose.
      </p>
    </div>
  </div>

  <p
    class="mt-10 border-l-4 border-brand-gold bg-brand-cream px-5 py-4 font-serif text-xl font-bold text-brand-burgundy md:text-2xl"
  >
    Because sometimes, one conversation can change your direction.
  </p>
</section>
