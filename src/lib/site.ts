/** Site-wide facts shared by components and tests. Copy follows the Doop designs. */
export const site = {
  name: 'Alfin Rahman',
  title: 'Alfin Rahman — UI/UX Designer & Front-end Developer',
  description:
    'Portfolio of Alfin Rahman: UI/UX design and front-end development, case studies and projects.',
  email: 'halofinnrm@gmail.com',
  linkedin: 'https://linkedin.com/in/alfisyahrir',
  github: 'https://github.com/alfinnrhmn',
} as const;

export const nav = [
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Gmail web compose link: opens in a new tab and needs no desktop email app (unlike mailto:). */
export function gmailCompose(to: string, subject = '', body = ''): string {
  const q = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) q.set('su', subject);
  if (body) q.set('body', body);
  return `https://mail.google.com/mail/?${q.toString()}`;
}
