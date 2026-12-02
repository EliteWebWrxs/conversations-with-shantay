# Conversations with Shantay

Landing page for Conversations with Shantay, a life coaching practice. It's built with SvelteKit 3 (Svelte 5), Tailwind CSS v4 and shadcn-svelte.

## Developing

```bash
pnpm install
pnpm dev
```

## Building

```bash
pnpm build
pnpm preview
```

## Project layout

- `src/routes/+page.svelte` assembles the page from the section components.
- `src/lib/components/site/` holds the page sections (hero, about, services, …).
- `src/lib/components/ui/` holds the shadcn-svelte components. Add more with `pnpm dlx shadcn-svelte@latest add <name>`.
- `src/lib/assets/` holds the source images. `@sveltejs/enhanced-img` turns them into responsive AVIF/WebP at build time.
- `src/lib/site.ts` holds the site title, description and booking calendar URL.
- `src/app.css` holds the Tailwind setup and brand theme tokens (orange `#ffa500`, blush `#ffebea`, slate `#737373`; Rufina headings, Oxygen body).

SvelteKit 3 uses `#lib/...` subpath imports (declared in `package.json` `imports`) in place of `$lib`, and its config lives in `vite.config.ts`.

## Booking calendar

Set `bookingEmbedUrl` in `src/lib/site.ts` to the booking widget URL, and the calendar appears under **Book a Complimentary Discovery Call**. The hero button scrolls to that section.
