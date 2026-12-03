import { defineEnvVars } from '@sveltejs/kit/env';

/** Optional text variable: blank or unset becomes undefined. */
const optional = (value: string | undefined) => value?.trim() || undefined;

export const variables = defineEnvVars({
  SMTP_HOST: {
    description:
      'SMTP server for the contact form, e.g. smtp.gmail.com. Leave unset to disable sending.',
    schema: optional
  },
  SMTP_PORT: {
    description: 'SMTP port: 465 (SSL, the default) or 587 (STARTTLS).',
    schema: (value) => {
      if (!value?.trim()) return 465;
      const port = Number(value);
      if (!Number.isInteger(port) || port <= 0) throw new Error('SMTP_PORT must be a port number');
      return port;
    }
  },
  SMTP_USER: { description: 'SMTP username (usually the full email address).', schema: optional },
  SMTP_PASS: {
    description: 'SMTP password. For Gmail / Google Workspace, use an app password.',
    schema: optional
  },
  CONTACT_TO_EMAIL: {
    description:
      'Where form submissions are delivered. Defaults to site.contactEmail in src/lib/site.ts.',
    schema: optional
  },
  CONTACT_FROM_EMAIL: {
    description:
      'The "From" address on form emails. Must be allowed by the SMTP account. Defaults to SMTP_USER.',
    schema: optional
  }
});
