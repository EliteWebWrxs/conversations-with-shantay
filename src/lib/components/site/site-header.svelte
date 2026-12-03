<script lang="ts">
  import { navLinks, site } from '#lib/site.js';
  import wordmark from '#lib/assets/wordmark.png?enhanced';
  import Menu from '@lucide/svelte/icons/menu';
  import X from '@lucide/svelte/icons/x';

  let open = $state(false);
</script>

<header class="sticky top-0 z-50 border-b border-brand-gold/60 bg-brand-ivory/95 backdrop-blur">
  <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
    <a
      href="#top"
      class="shrink-0"
      aria-label="{site.name}: back to top"
      onclick={() => (open = false)}
    >
      <enhanced:img src={wordmark} alt="" sizes="120px" class="h-14 w-auto md:h-16" />
    </a>

    <nav aria-label="Main" class="hidden lg:block">
      <ul class="flex items-center gap-1 text-[0.95rem]">
        {#each navLinks as link (link.href)}
          <li>
            <a
              href={link.href}
              class="rounded-md px-2.5 py-2 font-bold text-brand-burgundy transition-colors hover:bg-brand-cream"
            >
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <button
      type="button"
      class="rounded-md p-2 text-brand-burgundy hover:bg-brand-cream lg:hidden"
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label={open ? 'Close menu' : 'Open menu'}
      onclick={() => (open = !open)}
    >
      {#if open}<X class="size-6" />{:else}<Menu class="size-6" />{/if}
    </button>
  </div>

  {#if open}
    <nav id="mobile-nav" aria-label="Main" class="border-t border-brand-gold/40 lg:hidden">
      <ul class="mx-auto max-w-6xl px-5 py-2">
        {#each navLinks as link (link.href)}
          <li>
            <a
              href={link.href}
              class="block rounded-md px-2 py-3 text-lg font-bold text-brand-burgundy hover:bg-brand-cream"
              onclick={() => (open = false)}
            >
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}
</header>
