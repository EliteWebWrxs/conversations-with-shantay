import {
  CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL,
  SMTP_HOST,
  SMTP_PASS,
  SMTP_PORT,
  SMTP_USER
} from '$app/env/private';
import { site } from '#lib/site.js';
import nodemailer, { type Transporter } from 'nodemailer';

/** Whether SMTP is set up well enough to send. */
export const mailerConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

let transporter: Transporter | undefined;

function getTransporter(): Transporter {
  transporter ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465, // 465 is SSL from the start; 587 upgrades with STARTTLS.
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
  return transporter;
}

/** Strip line breaks so visitor input can't add extra email headers. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`).replace(/\n/g, '<br>');

export type ContactEmail = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

/** Email a contact/interest form submission to the site owner. Reply goes to the visitor. */
export async function sendContactEmail(entry: ContactEmail): Promise<void> {
  const rows: [string, string][] = [
    ['Name', entry.name],
    ['Email', entry.email],
    ['Phone', entry.phone || 'Not given'],
    ['Interested in', entry.interest],
    ['Message', entry.message || 'None']
  ];

  await getTransporter().sendMail({
    from: { name: 'Conversations with Shantay website', address: CONTACT_FROM_EMAIL ?? SMTP_USER! },
    to: CONTACT_TO_EMAIL ?? site.contactEmail,
    replyTo: { name: oneLine(entry.name), address: oneLine(entry.email) },
    subject: oneLine(`New interest: ${entry.interest} (${entry.name})`),
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n\n'),
    html: `<h2 style="color:#791233;font-family:Georgia,serif">New interest from the website</h2>
<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">
${rows
  .map(
    ([label, value]) =>
      `<tr><th align="left" valign="top" style="color:#791233;padding-right:16px">${label}</th><td>${escapeHtml(value)}</td></tr>`
  )
  .join('\n')}
</table>
<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Reply to this email to answer ${escapeHtml(oneLine(entry.name))} directly.</p>`
  });
}
