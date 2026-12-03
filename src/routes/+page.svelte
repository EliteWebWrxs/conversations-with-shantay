<script lang="ts">
  import AboutShantay from '#lib/components/site/about-shantay.svelte';
  import ChangeSeries from '#lib/components/site/change-series.svelte';
  import ContactForm from '#lib/components/site/contact-form.svelte';
  import EightWeek from '#lib/components/site/eight-week.svelte';
  import FindYourPlace from '#lib/components/site/find-your-place.svelte';
  import Hero from '#lib/components/site/hero.svelte';
  import MonthlyGatherings from '#lib/components/site/monthly-gatherings.svelte';
  import SiteFooter from '#lib/components/site/site-footer.svelte';
  import SiteHeader from '#lib/components/site/site-header.svelte';
  import Testimonials from '#lib/components/site/testimonials.svelte';
  import Welcome from '#lib/components/site/welcome.svelte';

  let { form } = $props();
</script>

<SiteHeader />
<main>
  <Hero />
  <Welcome />
  <AboutShantay />
  <Testimonials />
  <ChangeSeries />
  <MonthlyGatherings />
  <EightWeek />
  <FindYourPlace />
  <ContactForm {form} />
</main>
<SiteFooter />
