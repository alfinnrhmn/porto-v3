/**
 * Contact form (PRD FE-09, FE-16): validates in the browser with the shared zod schema (nothing opens
 * while invalid), then opens Gmail's compose window in a new tab with the message prefilled, and shows
 * buttons for Gmail and for the default email app (mailto:) as fallbacks. Nothing is sent to a server.
 */
import './zod-no-eval';
import { contactSchema, needLabels, toFieldErrors, type ContactData } from '../lib/contact-schema';
import { gmailCompose, site } from '../lib/site';
import { mailAppLabel, mailOpenLabel, mailOpenText } from './contact-messages';

const FIELDS = ['name', 'email', 'need', 'message'] as const;
type Field = (typeof FIELDS)[number];

/** The message as email parts: subject and body are plain text. */
function mailParts(data: ContactData) {
  const subject = `Portfolio: ${data.name.replace(/\s+/g, ' ')} (${needLabels[data.need]})`;
  const body = [data.message, '', `— ${data.name}`, data.email].join('\r\n');
  return {
    gmail: gmailCompose(site.email, subject, body),
    mailto: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

function init(form: HTMLFormElement): void {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const count = form.querySelector<HTMLElement>('[data-count]');
  const message = form.elements.namedItem('message') as HTMLTextAreaElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const read = (): Record<string, string> => {
    const data = new FormData(form);
    const out: Record<string, string> = {};
    for (const key of FIELDS) out[key] = String(data.get(key) ?? '');
    return out;
  };

  const box = (field: Field) => form.querySelector<HTMLElement>(`[data-field="${field}"]`)!;
  const controls = (field: Field) => [
    ...box(field).querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'),
  ];

  function setError(field: Field, text: string): void {
    const el = box(field).querySelector<HTMLElement>('[data-error]')!;
    el.textContent = text;
    el.hidden = false;
    controls(field).forEach((c) => c.setAttribute('aria-invalid', 'true'));
  }
  function clearError(field: Field): void {
    const el = box(field).querySelector<HTMLElement>('[data-error]')!;
    el.textContent = '';
    el.hidden = true;
    controls(field).forEach((c) => c.removeAttribute('aria-invalid'));
  }
  const clearErrors = () => FIELDS.forEach(clearError);
  const isInvalid = (field: Field) =>
    !box(field).querySelector<HTMLElement>('[data-error]')!.hidden;

  function focusFirstInvalid(): void {
    for (const field of FIELDS) {
      if (!isInvalid(field)) continue;
      const list = controls(field);
      (list.find((c) => (c as HTMLInputElement).checked) ?? list[0])?.focus();
      return;
    }
  }

  function clearStatus(): void {
    status.replaceChildren();
    delete status.dataset.state;
  }

  function showMailStatus(links: { gmail: string; mailto: string }): void {
    status.replaceChildren();
    status.dataset.state = 'success';
    const p = document.createElement('p');
    p.textContent = mailOpenText;
    const gmail = document.createElement('a');
    gmail.className = 'status__retry';
    gmail.href = links.gmail;
    gmail.target = '_blank';
    gmail.rel = 'noopener noreferrer';
    gmail.textContent = mailOpenLabel;
    const app = document.createElement('a');
    app.className = 'status__retry';
    app.href = links.mailto;
    app.textContent = mailAppLabel;
    const actions = document.createElement('div');
    actions.className = 'status__actions';
    actions.append(gmail, app);
    status.append(p, actions);
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
  }

  const updateCount = () => {
    if (count) count.textContent = `${message.value.length} / 2000`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearStatus();
    const parsed = contactSchema.safeParse(read());
    if (!parsed.success) {
      clearErrors();
      const seen = new Set<string>();
      for (const e of toFieldErrors(parsed.error)) {
        if (!(FIELDS as readonly string[]).includes(e.field) || seen.has(e.field)) continue;
        seen.add(e.field);
        setError(e.field as Field, e.message);
      }
      focusFirstInvalid();
      return;
    }
    clearErrors();
    const links = mailParts(parsed.data);
    showMailStatus(links);
    // Gmail in a new tab (a click handler may open it); the values stay in the form either way,
    // and the buttons above cover a blocked pop-up or another mail provider.
    window.open(links.gmail, '_blank', 'noopener,noreferrer');
  });

  // Once a field is flagged, re-check it as the visitor fixes it.
  const recheck = (field: Field) => {
    if (!isInvalid(field)) return;
    const parsed = contactSchema.safeParse(read());
    const issue = parsed.success
      ? undefined
      : toFieldErrors(parsed.error).find((e) => e.field === field);
    if (issue) setError(field, issue.message);
    else clearError(field);
  };
  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (target === message) updateCount();
    if ((FIELDS as readonly string[]).includes(target.name)) recheck(target.name as Field);
  });
  form.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.name === 'need') recheck('need');
  });

  updateCount();
}

document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach(init);
