<script lang="ts">
  import { enhance } from '$app/forms';
  import { page } from '$app/state';
  import { Button } from '#lib/components/ui/button/index.js';
  import { interestOptions, type Interest } from '#lib/site.js';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import Send from '@lucide/svelte/icons/send';

  type Values = {
    name: string;
    email: string;
    phone: string;
    interest: Interest | '';
    message: string;
  };
  type FormResult = {
    success?: boolean;
    values?: Values;
    errors?: Partial<Record<keyof Values, string>>;
    message?: string;
  } | null;

  let { form }: { form: FormResult } = $props();

  const isInterest = (value: string | null): value is Interest =>
    interestOptions.some((o) => o.value === value);

  // Preselect from links like "?interest=eight-week#contact"; keep what the visitor last submitted.
  function chosenInterest(): Interest | '' {
    const fromUrl = page.url.searchParams.get('interest');
    return form?.values?.interest || (isInterest(fromUrl) ? fromUrl : '');
  }
  let interest = $state<Interest | ''>(chosenInterest());
  $effect(() => {
    interest = chosenInterest();
  });

  let sending = $state(false);
  const inputClass =
    'mt-1 w-full rounded-lg border border-input bg-card px-3 py-2.5 text-base outline-none focus:border-brand-burgundy focus:ring-3 focus:ring-brand-burgundy/20 aria-invalid:border-destructive';
</script>

<section id="contact" class="bg-brand-cream">
  <div class="mx-auto max-w-3xl px-5 py-14">
    <h2 class="text-center font-serif text-3xl font-bold text-brand-burgundy md:text-4xl">
      Contact
    </h2>
    <div class="mx-auto mt-5 mb-6 h-[3px] w-24 bg-brand-gold"></div>
    <p class="text-center text-lg text-balance">
      Interested in the monthly gatherings, the eight-week virtual experience, or both? Let us know
      and we’ll be in touch.
    </p>

    {#if form?.success}
      <div
        class="mt-8 flex items-start gap-3 rounded-2xl border-2 border-brand-gold bg-card p-6"
        role="status"
      >
        <CircleCheck class="mt-1 size-6 shrink-0 text-brand-burgundy" aria-hidden="true" />
        <div>
          <p class="font-serif text-xl font-bold text-brand-burgundy">Thank you!</p>
          <p class="mt-1">Your message has been received. We’ll be in touch soon.</p>
        </div>
      </div>
    {:else}
      <form
        method="POST"
        action="?/contact"
        class="mt-8 space-y-5 rounded-2xl border-2 border-brand-gold bg-card p-6 md:p-8"
        use:enhance={() => {
          sending = true;
          return async ({ update }) => {
            await update({ reset: false, invalidateAll: false });
            sending = false;
          };
        }}
        novalidate
      >
        {#if form?.message}
          <p class="rounded-lg bg-destructive/10 px-4 py-3 text-destructive" role="alert">
            {form.message}
          </p>
        {/if}

        <div class="grid gap-5 sm:grid-cols-2">
          <label class="block font-bold">
            Name
            <input
              name="name"
              autocomplete="name"
              required
              value={form?.values?.name ?? ''}
              aria-invalid={form?.errors?.name ? 'true' : undefined}
              aria-describedby={form?.errors?.name ? 'name-error' : undefined}
              class={inputClass}
            />
            {#if form?.errors?.name}
              <span id="name-error" class="mt-1 block text-sm font-normal text-destructive">
                {form.errors.name}
              </span>
            {/if}
          </label>

          <label class="block font-bold">
            Email
            <input
              name="email"
              type="email"
              autocomplete="email"
              required
              value={form?.values?.email ?? ''}
              aria-invalid={form?.errors?.email ? 'true' : undefined}
              aria-describedby={form?.errors?.email ? 'email-error' : undefined}
              class={inputClass}
            />
            {#if form?.errors?.email}
              <span id="email-error" class="mt-1 block text-sm font-normal text-destructive">
                {form.errors.email}
              </span>
            {/if}
          </label>
        </div>

        <label class="block font-bold">
          Phone <span class="font-normal text-muted-foreground">(optional)</span>
          <input
            name="phone"
            type="tel"
            autocomplete="tel"
            value={form?.values?.phone ?? ''}
            class={inputClass}
          />
        </label>

        <fieldset aria-describedby={form?.errors?.interest ? 'interest-error' : undefined}>
          <legend class="font-bold">I’m interested in</legend>
          <div class="mt-2 grid gap-2 sm:grid-cols-3">
            {#each interestOptions as option (option.value)}
              <label
                class="flex cursor-pointer items-center gap-2 rounded-lg border border-input bg-card px-3 py-3 has-checked:border-brand-burgundy has-checked:bg-brand-cream"
              >
                <input
                  type="radio"
                  name="interest"
                  value={option.value}
                  bind:group={interest}
                  required
                  class="size-4 accent-brand-burgundy"
                />
                {option.label}
              </label>
            {/each}
          </div>
          {#if form?.errors?.interest}
            <span id="interest-error" class="mt-1 block text-sm text-destructive">
              {form.errors.interest}
            </span>
          {/if}
        </fieldset>

        <label class="block font-bold">
          Message <span class="font-normal text-muted-foreground">(optional)</span>
          <textarea name="message" rows="4" class={inputClass}
            >{form?.values?.message ?? ''}</textarea
          >
        </label>

        <!-- Spam trap: hidden from people, left empty by them. -->
        <div class="hidden" aria-hidden="true">
          <label>Website <input name="website" tabindex="-1" autocomplete="off" /></label>
        </div>

        <div class="flex justify-center pt-2">
          <Button
            type="submit"
            disabled={sending}
            variant="brand"
            size="pill"
            class="px-12 py-4 text-xl"
          >
            <Send aria-hidden="true" />
            {sending ? 'Sending…' : 'Send Message'}
          </Button>
        </div>
      </form>
    {/if}
  </div>
</section>
