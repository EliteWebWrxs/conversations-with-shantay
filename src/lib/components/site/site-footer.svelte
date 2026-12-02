<script lang="ts">
  import { site } from '#lib/site.js';

  const { cities, state } = site.serviceArea;
  const year = new Date().getFullYear();
</script>

<footer class="bg-secondary px-5 py-10 text-center text-sm">
  <p>© {year}. Conversations with Shantay, LLC.</p>
  <p>All rights reserved.</p>
  <p class="mt-3">
    Coaching, workshops and consulting in {cities.slice(0, -1).join(', ')} and {cities.at(-1)},
    {state}, and online.
  </p>
</footer>
