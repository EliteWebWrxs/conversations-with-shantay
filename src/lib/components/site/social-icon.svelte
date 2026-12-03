<script lang="ts" module>
  // Official brand marks from simple-icons (CC0). `?raw` inlines just these three SVGs at build time.
  import facebook from 'simple-icons/icons/facebook.svg?raw';
  import instagram from 'simple-icons/icons/instagram.svg?raw';
  import tiktok from 'simple-icons/icons/tiktok.svg?raw';

  const pathOf = (svg: string) => svg.match(/ d="([^"]+)"/)?.[1] ?? '';

  const paths: Record<string, string> = {
    Instagram: pathOf(instagram),
    TikTok: pathOf(tiktok),
    Facebook: pathOf(facebook)
  };
</script>

<script lang="ts">
  let { name, class: className = 'size-5' }: { name: string; class?: string } = $props();
</script>

{#if paths[name]}
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class={className}>
    <path d={paths[name]} />
  </svg>
{/if}
