// The contact form contract (PRD section 9). Shared by the browser form and the server endpoint.
import { z } from 'astro/zod';

export const needs = ['ui_ux_design', 'front_end', 'collaboration'] as const;
export type Need = (typeof needs)[number];

export const needLabels: Record<Need, string> = {
  ui_ux_design: 'UI/UX design',
  front_end: 'Front-end development',
  collaboration: 'Collaboration or mentoring',
};

/** Trim, normalise newlines and drop control characters (keeps \n and \t). */
export function cleanText(value: string): string {
  return (
    value
      .replace(/\r\n?/g, '\n')
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
  );
}

const text = z.string({ error: 'Required' }).transform(cleanText);

export const contactSchema = z.object({
  name: text.pipe(
    z
      .string()
      .min(2, 'Please enter your name (2 characters or more)')
      .max(80, 'Name is too long (80 characters max)'),
  ),
  email: text.pipe(
    z
      .email('Please enter a valid email address')
      .max(254, 'Email is too long')
      .transform((v) => v.toLowerCase()),
  ),
  need: z.enum(needs, { error: 'Please choose what you need' }),
  message: text.pipe(
    z
      .string()
      .min(10, 'Please write at least 10 characters')
      .max(2000, 'Message is too long (2000 characters max)'),
  ),
  /** Honeypot: real people never see it, so it must stay empty. */
  website: z.string().max(200).optional().default(''),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export type FieldError = { field: string; code: string; message: string };

/** Body of every non-2xx answer of `POST /api/contact` (PRD section 9). */
export type ApiError = {
  error: {
    code:
      | 'bad_request'
      | 'payload_too_large'
      | 'unsupported_media_type'
      | 'validation_failed'
      | 'rate_limited'
      | 'internal';
    message: string;
    errors?: FieldError[];
    /** Seconds until the next attempt is accepted (`rate_limited` only; also in the Retry-After header). */
    retry_after?: number;
  };
};

/** Body of a successful answer (HTTP 201). */
export type ApiSuccess = { id: string };

export function toFieldErrors(error: z.ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field: String(issue.path[0] ?? ''),
    code: issue.code,
    message: issue.message,
  }));
}
