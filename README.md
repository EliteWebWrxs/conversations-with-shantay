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

- `src/routes/+page.svelte` assembles the one-page site from the section components; `+page.server.ts` handles the contact/interest form.
- `src/lib/components/site/` holds the sections: header, hero, welcome, about Shantay, The Change Series, monthly gatherings, eight-week experience, call to action, contact form and footer.
- `src/lib/components/ui/` holds the shadcn-svelte components. Add more with `pnpm dlx shadcn-svelte@latest add <name>`.
- `src/lib/assets/` holds the source images. `@sveltejs/enhanced-img` turns them into responsive AVIF/WebP at build time.
- `src/lib/site.ts` holds the editable content settings: titles, social links, gathering venue, time, price and optional payment link, the eight-week program details, and the navigation.
- `src/lib/gatherings.ts` works out the upcoming gathering dates (every third Saturday, Florida time).
- `src/app.css` holds the Tailwind setup and brand theme tokens (burgundy `#791233`, gold `#dfb854`, cream `#fcede5`, ivory `#fcf6f0`; Rufina headings, Oxygen body).

SvelteKit 3 uses `#lib/...` subpath imports (declared in `package.json` `imports`) in place of `$lib`, and its config lives in `vite.config.ts`.

## Contact / interest form

Submissions are emailed with [Nodemailer](https://nodemailer.com) over SMTP (`src/lib/server/mailer.ts`). Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` (and optionally `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) in Vercel's environment variables and redeploy. Replies go straight to the visitor. Until SMTP is set, the form shows a "not accepting messages yet" notice instead of losing submissions. See `.env.example`.

## Monthly gathering payments

To take the $20 payment online, create a Stripe Payment Link and put its URL in `site.gatherings.paymentUrl`. A "Reserve Your Spot" button then appears in the Monthly Gatherings section.
