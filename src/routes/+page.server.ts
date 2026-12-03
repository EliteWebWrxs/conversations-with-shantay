import { fail } from '@sveltejs/kit';
import { mailerConfigured, sendContactEmail } from '#lib/server/mailer.js';
import { interestOptions, type Interest } from '#lib/site.js';
import type { Actions } from './$types';

const interestLabels = new Map<string, string>(interestOptions.map((o) => [o.value, o.label]));
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  interest: Interest | '';
  message: string;
};

export const actions: Actions = {
  contact: async ({ request }) => {
    const form = await request.formData();
    const field = (key: string) => String(form.get(key) ?? '').trim();

    const values: ContactValues = {
      name: field('name').slice(0, 200),
      email: field('email').slice(0, 200),
      phone: field('phone').slice(0, 50),
      interest: (interestLabels.has(field('interest')) ? field('interest') : '') as Interest | '',
      message: field('message').slice(0, 5000)
    };

    // Honeypot: real visitors never see or fill this field; bots usually do. Pretend it worked.
    if (field('website')) return { success: true };

    const errors: Partial<Record<keyof ContactValues, string>> = {};
    if (!values.name) errors.name = 'Please enter your name.';
    if (!EMAIL.test(values.email)) errors.email = 'Please enter a valid email address.';
    if (!values.interest) errors.interest = 'Please choose what you’re interested in.';
    if (Object.keys(errors).length) return fail(400, { values, errors });

    if (!mailerConfigured) {
      console.error('Contact form: SMTP is not configured, so the submission was not sent.');
      return fail(503, {
        values,
        errors: {},
        message:
          'Sorry, the form isn’t accepting messages just yet. Please reach out on social media in the meantime.'
      });
    }

    try {
      await sendContactEmail({ ...values, interest: interestLabels.get(values.interest)! });
    } catch (error) {
      console.error('Contact form: sending the email failed', error);
      return fail(502, {
        values,
        errors: {},
        message: 'Sorry, something went wrong sending your message. Please try again in a moment.'
      });
    }

    return { success: true };
  }
};
