/**
 * "A bit about me" cards (Doop `data-tc-slide`): three cards in a ring that step one place to the
 * left every 4 s (3.2 s hold + 0.8 s move). Auto-advance waits while hovered, keyboard-focused,
 * off screen or in a hidden tab, carries on after manual moves, and never runs with reduced motion.
 * Without JavaScript the markup stays a scroll row (mobile/tablet) or a static fan (desktop).
 */
const CYCLE_MS = 4000;
const MOVE_MS = 800;
const SWIPE_PX = 40;

export function initAboutSlider(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const dotsHost = root.querySelector<HTMLElement>('[data-dots]');
  if (!track || !dotsHost) return;

  const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')];
  const count = slides.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const main = Math.max(
    0,
    slides.findIndex((s) => s.classList.contains('is-main')),
  );

  let active = main;
  let timer: number | undefined;
  let wrapTimer: number | undefined;
  let hovering = false;
  let focused = false;
  let visible = false;

  const POSITIONS = ['center', 'right', 'left'] as const;

  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dot';
    b.setAttribute('aria-label', `Show card ${i + 1} of ${count}`);
    b.addEventListener('click', () => manual(i));
    dotsHost.append(b);
    return b;
  });

  function paint(): void {
    slides.forEach((s, i) => {
      s.dataset.pos = POSITIONS[(i - active + count) % count];
      if (i === active) s.setAttribute('data-active', '');
      else s.removeAttribute('data-active');
    });
    dots.forEach((d, i) => {
      if (i === active) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  }

  /** One step either way. The card that changes side passes behind the middle one, faded out. */
  function go(to: number): void {
    const next = (to + count) % count;
    if (next === active) return;
    const forward = (next - active + count) % count === 1;
    const before = slides.map((s) => s.dataset.pos);
    const previous = slides[active];

    window.clearTimeout(wrapTimer);
    slides.forEach((s) => {
      delete s.dataset.wrap;
      delete s.dataset.leaving;
    });
    active = next;
    paint();
    void track!.offsetWidth; // restart the wrap animation when it is still running

    previous.dataset.leaving = '';
    slides.forEach((s, i) => {
      const jumped =
        (before[i] === 'left' && s.dataset.pos === 'right') ||
        (before[i] === 'right' && s.dataset.pos === 'left');
      if (jumped) s.dataset.wrap = forward ? 'forward' : 'back';
    });
    wrapTimer = window.setTimeout(() => {
      slides.forEach((s) => {
        delete s.dataset.wrap;
        delete s.dataset.leaving;
      });
    }, MOVE_MS);
  }

  function schedule(): void {
    window.clearTimeout(timer);
    if (reduced.matches || hovering || focused || !visible || document.hidden) return;
    timer = window.setTimeout(() => {
      go(active + 1);
      schedule();
    }, CYCLE_MS);
  }

  /** A move the visitor asked for: the next automatic step waits a full cycle from here. */
  function manual(to: number): void {
    go(to);
    schedule();
  }

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') manual(active + 1);
    else if (e.key === 'ArrowLeft') manual(active - 1);
    else if (e.key === 'Home') manual(0);
    else if (e.key === 'End') manual(count - 1);
    else return;
    e.preventDefault();
    focused = true; // a keyboard user is driving: wait for them
    schedule();
  });

  let startX: number | undefined;
  let swiped = false;
  track.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    swiped = false;
  });
  track.addEventListener('pointerup', (e) => {
    if (startX === undefined) return;
    const dx = e.clientX - startX;
    startX = undefined;
    if (Math.abs(dx) < SWIPE_PX) return;
    swiped = true;
    manual(active + (dx < 0 ? 1 : -1));
  });
  track.addEventListener('pointercancel', () => (startX = undefined));

  slides.forEach((s, i) => {
    s.addEventListener('click', () => {
      if (!swiped && i !== active) manual(i);
    });
    // hover pauses, as in the design; touch has no hover, so ignore it there
    s.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      hovering = true;
      schedule();
    });
    s.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      hovering = false;
      schedule();
    });
  });

  root.addEventListener('focusin', (e) => {
    focused = (e.target as HTMLElement).matches(':focus-visible');
    schedule();
  });
  root.addEventListener('focusout', (e) => {
    if (root.contains(e.relatedTarget as Node | null)) return;
    focused = false;
    schedule();
  });

  new IntersectionObserver(
    (entries) => {
      visible = entries.some((en) => en.isIntersecting);
      schedule();
    },
    { threshold: 0.35 },
  ).observe(track);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);

  paint();
  root.setAttribute('data-enhanced', '');
}
