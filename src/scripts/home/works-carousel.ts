/**
 * Home "Works" 3D coverflow carousel (PRD FE-04, section 8.3).
 *
 * The markup is server-rendered and readable without JS (first project only, plus a link list).
 * This script positions the slides: it writes three custom properties per slide (`--x` offset in
 * slides, `--cl` clamped offset, `--a1` min(|offset|, 1)); CSS turns them into the coverflow
 * transform with per-breakpoint sizes, so resizing needs no JS.
 *
 * Behaviour: click a side slide to rotate it to the centre, click the centre slide or the button to
 * open the project, arrow keys and dots, swipe on touch, auto-advance (waits while hovered or
 * keyboard-focused, carries on after manual moves, off for `prefers-reduced-motion`).
 */
const HOLD_MS = 2600;
const MOVE_MS = 1000;

const mod = (n: number, size: number) => ((Math.round(n) % size) + size) % size;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

interface Move {
  from: number;
  to: number;
  start: number;
}

export function initWorksCarousel(root: HTMLElement): void {
  const slides = [...root.querySelectorAll<HTMLElement>('[data-wk-slide]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-wk-panel]')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-wk-dot]')];
  const stage = root.querySelector<HTMLElement>('[data-wk-stage]');
  const live = root.querySelector<HTMLElement>('[data-wk-live]');
  const counter = root.closest('section')?.querySelector<HTMLElement>('[data-wk-n]') ?? null;
  const total = slides.length;
  if (total < 2 || !stage) return;

  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const titles = slides.map((s) => s.dataset.title ?? '');

  let current = 0; // index shown in the centre (and in the caption)
  let pos = 0; // fractional position while moving
  let move: Move | null = null;
  let raf = 0;
  let timer = 0;
  let hovering = false;
  let focused = false;
  let visible = true;
  let announce = false;

  const canRun = () =>
    !reducedQuery.matches && !hovering && !focused && visible && !document.hidden;

  /* ---- drawing ---- */
  function draw(): void {
    slides.forEach((el, i) => {
      let x = (((i - pos) % total) + total) % total;
      if (x > total / 2) x -= total;
      const a = Math.abs(x);
      el.style.setProperty('--x', x.toFixed(4));
      el.style.setProperty('--cl', Math.max(-1, Math.min(1, x)).toFixed(4));
      el.style.setProperty('--a1', Math.min(a, 1).toFixed(4));
      el.style.zIndex = String(Math.round(100 - a * 20));
      el.style.visibility = a > 2.3 ? 'hidden' : 'visible';
    });
  }

  function showCurrent(): void {
    slides.forEach((el, i) => {
      const on = i === current;
      el.classList.toggle('is-current', on);
      const link = el.querySelector<HTMLElement>('a');
      if (link) {
        link.tabIndex = on ? 0 : -1;
        if (on) link.removeAttribute('aria-hidden');
        else link.setAttribute('aria-hidden', 'true');
      }
    });
    panels.forEach((p, i) => p.classList.toggle('is-active', i === current && !move));
    dots.forEach((d, i) => {
      const on = i === current;
      d.classList.toggle('is-active', on);
      d.setAttribute('aria-current', on ? 'true' : 'false');
    });
    if (counter) counter.textContent = String(current + 1);
  }

  /* ---- movement ---- */
  function step(now: number): void {
    raf = 0;
    if (!move) return;
    const k = Math.min(1, (now - move.start) / MOVE_MS);
    pos = move.from + (move.to - move.from) * ease(k);
    if (k >= 1) {
      current = mod(move.to, total);
      pos = current;
      move = null;
      showCurrent();
      draw();
      if (announce && live) {
        live.textContent = `Slide ${current + 1} of ${total}: ${titles[current]}`;
        announce = false;
      }
      schedule();
      return;
    }
    draw();
    raf = requestAnimationFrame(step);
  }

  function goTo(index: number, byUser: boolean): void {
    const base = move ? move.to : Math.round(pos);
    let delta = mod(index, total) - mod(base, total);
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    if (delta === 0) return;
    if (byUser) announce = true;
    window.clearTimeout(timer);
    panels.forEach((p) => p.classList.remove('is-active'));
    move = { from: pos, to: base + delta, start: performance.now() };
    if (reducedQuery.matches) {
      pos = move.to;
      current = mod(move.to, total);
      move = null;
      showCurrent();
      draw();
      if (announce && live) {
        live.textContent = `Slide ${current + 1} of ${total}: ${titles[current]}`;
        announce = false;
      }
      return;
    }
    // Keep the counter and dots honest as soon as the move starts.
    const target = mod(move.to, total);
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === target);
      d.setAttribute('aria-current', i === target ? 'true' : 'false');
    });
    if (counter) counter.textContent = String(target + 1);
    if (!raf) raf = requestAnimationFrame(step);
  }

  /* ---- auto-advance ---- */
  function schedule(): void {
    window.clearTimeout(timer);
    if (!canRun() || move) return;
    timer = window.setTimeout(() => goTo(current + 1, false), HOLD_MS);
  }

  /* ---- events ---- */
  slides.forEach((el, i) => {
    el.querySelector('a')?.addEventListener('click', (e) => {
      if (swiped) {
        e.preventDefault();
        return;
      }
      if (!move && i === current) return; // centre slide: follow the link
      e.preventDefault();
      if (i !== mod(move ? move.to : current, total)) goTo(i, true);
    });
  });

  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i, true)));

  root.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    focused = true; // a keyboard user is driving: wait for them
    goTo((move ? mod(move.to, total) : current) + (e.key === 'ArrowRight' ? 1 : -1), true);
  });

  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    hovering = true;
    window.clearTimeout(timer);
  });
  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return;
    hovering = false;
    schedule();
  });
  // only keyboard focus holds it: a mouse click or tap must not stop the rotation for good
  root.addEventListener('focusin', (e) => {
    focused = (e.target as HTMLElement).matches(':focus-visible');
    schedule();
  });
  root.addEventListener('focusout', (e) => {
    if (e.relatedTarget instanceof Node && root.contains(e.relatedTarget)) return;
    focused = false;
    schedule();
  });

  // Swipe on touch / pen. Vertical gestures keep scrolling the page (`touch-action: pan-y`).
  let swiped = false;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    tracking = true;
    swiped = false;
    startX = e.clientX;
    startY = e.clientY;
  });
  stage.addEventListener('pointermove', (e) => {
    if (!tracking) return;
    if (
      Math.abs(e.clientX - startX) > 12 &&
      Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY)
    )
      swiped = true;
  });
  const endSwipe = (e: PointerEvent) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    if (swiped && Math.abs(dx) > 40)
      goTo((move ? mod(move.to, total) : current) + (dx < 0 ? 1 : -1), true);
    window.setTimeout(() => (swiped = false), 0);
  };
  stage.addEventListener('pointerup', endSwipe);
  stage.addEventListener('pointercancel', () => {
    tracking = false;
    swiped = false;
  });

  // Run only while the carousel is on screen and the tab is visible.
  new IntersectionObserver(
    (entries) => {
      visible = entries.some((en) => en.isIntersecting);
      if (visible) schedule();
      else window.clearTimeout(timer);
    },
    { threshold: 0.2 },
  ).observe(root);
  document.addEventListener('visibilitychange', () =>
    document.hidden ? window.clearTimeout(timer) : schedule(),
  );
  reducedQuery.addEventListener('change', schedule);

  /* ---- start ---- */
  root.dataset.ready = '';
  showCurrent();
  draw();
  schedule();
}
