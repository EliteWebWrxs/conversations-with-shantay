<script lang="ts">
  import { navLinks, site, socialLinks } from '#lib/site.js';
  import SocialIcon from './social-icon.svelte';

  const { region, cities, state } = site.serviceArea;
  const { venue } = site.gatherings;
  const others = cities.filter((city) => city !== venue.city);
  const nearby =
    others.length > 1 ? `${others.slice(0, -1).join(', ')} and ${others.at(-1)}` : others.join('');
  const year = new Date().getFullYear();
</script>

<footer
  class="border-t-4 border-brand-gold bg-brand-burgundy-dark px-5 py-12 text-center text-brand-ivory"
>
  <p class="font-serif text-xl tracking-widest text-brand-gold uppercase">{site.tagline}</p>

  <nav aria-label="Footer" class="mt-6">
    <ul class="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
      {#each navLinks as link (link.href)}
        <li><a href={link.href} class="hover:text-brand-gold hover:underline">{link.label}</a></li>
      {/each}
    </ul>
  </nav>

  {#if socialLinks.length}
    <nav aria-label="Social media" class="mt-8">
      <p class="font-serif text-lg font-bold">Follow Shantay</p>
      <ul class="mt-3 flex flex-wrap justify-center gap-3 text-sm">
        {#each socialLinks as profile (profile.name)}
          <li>
            <a
              href={profile.url}
              target="_blank"
              rel="me noopener"
              class="inline-flex items-center gap-2 rounded-full border border-brand-gold px-4 py-2 font-bold transition-colors hover:bg-brand-gold hover:text-brand-burgundy-dark"
            >
              <SocialIcon name={profile.name} class="size-5" />
              {profile.name}
              <span class="font-normal">{profile.handle}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}

  <p class="mx-auto mt-8 max-w-2xl text-sm text-balance">
    The Change Series meets monthly at {venue.name} in {venue.city}, {state}, welcoming the {region}
    including {nearby}. The eight-week experience is virtual.
  </p>
  <p class="mt-6 text-sm">© {year}. {site.legalName}. All rights reserved.</p>
</footer>
