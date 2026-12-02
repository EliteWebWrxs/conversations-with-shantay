<script lang="ts">
  import '../app.css';
  import { site } from '#lib/site.js';

  let { children } = $props();
</script>

<svelte:head>
  <title>{site.title}</title>
  <meta name="description" content={site.description} />
  <meta name="author" content={site.author} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={site.title} />
  <meta property="og:description" content={site.description} />
  <meta property="og:image" content="/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="/og-image.jpg" />
</svelte:head>

{@render children()}
