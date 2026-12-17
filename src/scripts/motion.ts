/**
 * Home-style motion for every page: split-letter headings, fade-up text, clipped media reveals,
 * IntersectionObserver triggers, and smooth scrolling (Lenis). Ported from the Doop motion block.
 *
 * Safety rules (PRD FE-07):
 *  - nothing runs with `prefers-reduced-motion` or under browser automation (visual tests);
 *  - reveal states are only added after this script runs, so no-JS visitors see everything;
 *  - anything scrolled past without being seen is revealed.
 *
 * Opt out per element with `data-no-motion`; hero text gets a shorter delay via `[data-hero]`.
 * Home start-up: `[data-preloader]` holds the reveals, `[data-split-hero]` rises letter by letter and
 * the cards of `[data-fan]` spread out from a stack behind the middle one.
 * Tests can force the script on with `window.__rvForce = true` before load.
 */
type RvEl = HTMLElement & { _n?: number; _rvFor?: HTMLElement };

const SELECTOR = [
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'li',
  'figcaption',
  'blockquote',
  '.tag',
  'figure',
  'img',
  '.crop',
  '.btn',
  '[data-next]',
].join(',');

/** When the preloader has lifted enough for the page to start moving (Doop: 1.3 s + 0.25 s). */
const PRELOAD_MS = 1550;

const win = window as unknown as { __rvMotion?: number; __rvForce?: boolean };

export function initMotion(): void {
  const d = document;
  const root = d.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // automated runs (screenshots, tests) get the page without the start-up screen
  if (navigator.webdriver && !win.__rvForce) d.querySelector('[data-preloader]')?.remove();
  if (win.__rvMotion || reduced || (navigator.webdriver && !win.__rvForce)) return;
  win.__rvMotion = 1;
  root.classList.add('rv');

  const $ = <T extends HTMLElement = HTMLElement>(sel: string, scope: ParentNode = d): T[] => [
    ...scope.querySelectorAll<T>(sel),
  ];
  const cs = (el: Element) => getComputedStyle(el);

  let framed = true;
  try {
    framed = window.top !== window.self;
  } catch {
    /* cross-origin parent: treat as framed */
  }
  const scrollable = !framed && root.scrollHeight > innerHeight + 40;

  const usesGradientText = (el: HTMLElement) =>
    [el, ...$('*', el)].some((n) => {
      const c = cs(n);
      return (
        c.backgroundClip === 'text' || c.getPropertyValue('-webkit-background-clip') === 'text'
      );
    });

  function split(el: RvEl, base: number, ownTextOnly = false): void {
    let n = 0;
    const walker = d.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (node.textContent?.trim() && (!ownTextOnly || node.parentElement === el)) nodes.push(node);
    }
    nodes.forEach((node) => {
      const frag = d.createDocumentFragment();
      (node.textContent ?? '').split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.append(part);
          return;
        }
        const word = d.createElement('span');
        word.className = 'rv-w';
        [...part].forEach((ch) => {
          const c = d.createElement('span');
          c.className = 'rv-c';
          c.textContent = ch;
          c.style.setProperty('--i', String(n++));
          word.append(c);
        });
        frag.append(word);
      });
      node.replaceWith(frag);
    });
    el.dataset.rv = 'split';
    el.style.setProperty('--rd', `${base}s`);
    el._n = n;
  }

  function cleanup(el: RvEl): void {
    if (el.dataset.rv === 'split') {
      $('.rv-w', el).forEach((w) => w.replaceWith(w.textContent ?? ''));
      el.normalize();
    }
    el.classList.remove('rv-in');
    delete el.dataset.rv;
    el.style.removeProperty('--rd');
    el.style.removeProperty('--dx');
    if (!el.getAttribute('style')) el.removeAttribute('style');
  }

  function show(el: RvEl | undefined): void {
    if (!el || !el.dataset.rv || el.classList.contains('rv-in')) return;
    el.classList.add('rv-in');
    const delay = parseFloat(el.style.getPropertyValue('--rd')) || 0;
    setTimeout(() => cleanup(el), delay * 1000 + (el._n ?? 0) * 24 + 1500);
  }

  const kids = new Map<Element, number>();
  $<RvEl>(SELECTOR).forEach((el) => {
    const parent = el.parentElement;
    if (!parent || parent.closest('[data-rv],nav,header.top,[data-no-motion]')) return;
    if (el.closest('[data-no-motion]') || el.matches('[data-split-hero]')) return;
    if (/opacity|translate|clip-path|animation|filter/.test(el.getAttribute('style') ?? '')) return;
    const c = cs(el);
    if (
      c.display === 'none' ||
      c.position === 'fixed' ||
      c.position === 'sticky' ||
      c.animationName !== 'none' ||
      !el.offsetHeight
    )
      return;

    const hero = !!el.closest('[data-hero]');
    const tag = el.tagName;
    const media = tag === 'IMG' || tag === 'FIGURE' || el.classList.contains('crop');
    if (media && (hero || (c.position === 'absolute' && tag === 'IMG') || el.offsetWidth < 200))
      return;

    const k = kids.get(parent) ?? 0;
    kids.set(parent, k + 1);
    const delay = (hero ? 0.1 : 0) + Math.min(k * 0.07, 0.35);
    const text = (el.textContent ?? '').trim();
    const big = parseFloat(c.fontSize) >= 48;
    const splittable =
      (tag === 'H1' || tag === 'H2' || tag === 'H3' || (tag === 'P' && big)) &&
      text.length <= 100 &&
      !usesGradientText(el) &&
      !el.querySelector('img,svg');
    if (splittable) split(el, hero ? 0.2 : delay);
    else {
      el.dataset.rv = media ? 'clip' : 'up';
      el.style.setProperty('--rd', `${delay.toFixed(3)}s`);
    }
  });

  // Home: the case study cards start stacked behind the middle one, then fan out.
  $('[data-fan]').forEach((fan) => {
    const cards = $<RvEl>('[data-fan-card]', fan);
    const middle = cards.find((c) => c.dataset.fanCard === 'middle');
    if (!middle) return;
    const centre = middle.offsetLeft + middle.offsetWidth / 2;
    cards.forEach((c) => {
      const dx = Math.round(centre - (c.offsetLeft + c.offsetWidth / 2));
      c.style.setProperty('--dx', `${dx}px`);
      c.style.setProperty('--rd', c === middle ? '0s' : '0.09s');
      c.dataset.rv = 'fan';
    });
  });

  // The preloader is pure CSS and starts at first paint, so count from there. A script that arrives
  // once it is already lifting must not hide a headline the visitor can see.
  const painted = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
  const since = painted === undefined ? 0 : performance.now() - painted;
  const preloading = !!d.querySelector('[data-preloader]') && since < PRELOAD_MS - 250;
  const startAt = preloading ? PRELOAD_MS - since : 0;

  // Home: the headline's own words rise letter by letter; the rotating word keeps its own animation.
  const headlines = preloading ? $<RvEl>('[data-split-hero]') : [];
  headlines.forEach((el) => split(el, 0.2, true));
  setTimeout(() => headlines.forEach(show), startAt);

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting && e.boundingClientRect.bottom >= 0) return;
        io.unobserve(e.target);
        const target = e.target as RvEl;
        const real = target._rvFor ?? target;
        if (target._rvFor) target.remove();
        show(real);
      }),
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );

  const observe = (el: RvEl) => {
    if (el.dataset.rv === 'clip') {
      // Clipped media has no visible box to observe, so observe a placeholder at its position.
      const probe = d.createElement('i') as RvEl;
      const host = (el.offsetParent as HTMLElement | null) ?? el.parentElement;
      probe.style.cssText = `position:absolute;pointer-events:none;left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${el.offsetHeight}px`;
      probe._rvFor = el;
      host?.append(probe);
      io.observe(probe);
    } else io.observe(el);
  };
  const waiting = $<RvEl>('[data-rv]').filter((el) => !headlines.includes(el));
  if (startAt) setTimeout(() => waiting.forEach(observe), startAt);
  else waiting.forEach(observe);

  // Anything scrolled past without being seen (jump links, reloads mid-page) is revealed too.
  let timer: ReturnType<typeof setTimeout> | undefined;
  addEventListener(
    'scroll',
    () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = undefined;
        // At the very end of the page the observer's trigger line (8% above the bottom edge) can
        // never be crossed by what sits there, so anything already on screen counts as seen.
        const atEnd = scrollY + innerHeight >= d.documentElement.scrollHeight - 2;
        const line = atEnd ? innerHeight : innerHeight * 0.92;
        $<RvEl>('[data-rv]:not(.rv-in)').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top < line) show(el);
        });
      }, 150);
    },
    { passive: true },
  );

  if (!scrollable) return;
  void import('lenis').then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    const raf = (t: number) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  });
}
