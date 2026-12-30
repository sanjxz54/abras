/**
 * Compositor-only interaction polish (transform + opacity):
 *  - IntersectionObserver scroll reveal for below-fold studio panels & cards
 *  - Subtle desktop card tilt + directional phosphor border catchlight (--mx/--my)
 *  - Delegated tactile ripple for primary buttons
 * Honors live prefers-reduced-motion changes and fine-pointer capabilities.
 */
import { log, logWarn } from './logger';

const reducedMql = window.matchMedia('(prefers-reduced-motion: reduce)');
const fineMql = window.matchMedia('(hover: hover) and (pointer: fine)');

export function setupReveal(): void {
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('.reveal-target, footer'),
  );

  if (reducedMql.matches || !('IntersectionObserver' in window)) {
    if (!('IntersectionObserver' in window)) {
      logWarn('Reveal', 'IntersectionObserver unavailable');
    }
    targets.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.remove('reveal-pending');
        el.classList.add('revealed');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
  );

  targets.forEach((el) => {
    el.classList.add('reveal-pending');
    io.observe(el);
  });

  const onReducedChange = (e: MediaQueryListEvent): void => {
    if (!e.matches) return;
    io.disconnect();
    targets.forEach((el) => {
      el.classList.remove('reveal-pending');
      el.classList.add('revealed');
    });
    reducedMql.removeEventListener('change', onReducedChange);
  };
  reducedMql.addEventListener('change', onReducedChange);
  log('Reveal', 'observing %d elements', targets.length);
}

export function setupCardTilt(): void {
  if (!fineMql.matches) return;
  const MAX_TILT = 3.5;
  let raf = 0;
  let card: HTMLElement | null = null;
  let mx = 0;
  let my = 0;
  let rectLeft = 0;
  let rectTop = 0;
  let rectWidth = 1;
  let rectHeight = 1;
  let lastMx = Number.NaN;
  let lastMy = Number.NaN;

  function clear(): void {
    if (card) {
      card.style.transform = '';
      card.classList.remove('tilting');
    }
    card = null;
    lastMx = Number.NaN;
    lastMy = Number.NaN;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function acquire(el: HTMLElement): void {
    if (card === el) return;
    const r = el.getBoundingClientRect();
    if (card) {
      card.style.transform = '';
      card.classList.remove('tilting');
    }
    card = el;
    rectLeft = r.left;
    rectTop = r.top;
    rectWidth = r.width || 1;
    rectHeight = r.height || 1;
    lastMx = Number.NaN;
    lastMy = Number.NaN;
    card.classList.add('tilting');
  }

  function apply(): void {
    raf = 0;
    if (
      !card ||
      !card.isConnected ||
      card.hidden ||
      reducedMql.matches ||
      !fineMql.matches ||
      document.body.classList.contains('overlay-open') ||
      document.body.classList.contains('motion-disabled')
    ) {
      clear();
      return;
    }
    if (
      mx < rectLeft ||
      mx > rectLeft + rectWidth ||
      my < rectTop ||
      my > rectTop + rectHeight
    ) {
      clear();
      return;
    }
    const px = Math.max(-0.5, Math.min(0.5, (mx - rectLeft) / rectWidth - 0.5));
    const py = Math.max(-0.5, Math.min(0.5, (my - rectTop) / rectHeight - 0.5));
    const rx = (-py * MAX_TILT).toFixed(2);
    const ry = (px * MAX_TILT).toFixed(2);
    card.style.transform = `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg)`;

    const lx = Math.round(mx - rectLeft);
    const ly = Math.round(my - rectTop);
    if (lx !== lastMx || ly !== lastMy) {
      lastMx = lx;
      lastMy = ly;
      card.style.setProperty('--mx', `${lx}px`);
      card.style.setProperty('--my', `${ly}px`);
    }
  }

  document.addEventListener(
    'pointermove',
    (e) => {
      if (
        e.pointerType === 'touch' ||
        reducedMql.matches ||
        !fineMql.matches ||
        document.body.classList.contains('motion-disabled')
      ) {
        if (card) clear();
        return;
      }
      if (document.body.classList.contains('overlay-open')) {
        if (card) clear();
        return;
      }
      const el =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>('.studio-card')
          : null;
      if (!el || el.hidden) {
        if (card) clear();
        return;
      }
      if (el !== card) acquire(el);
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    },
    { passive: true },
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      if (card && !(e.relatedTarget instanceof Node && card.contains(e.relatedTarget))) {
        clear();
      }
    },
    { passive: true },
  );

  window.addEventListener('resize', clear, { passive: true });
  window.addEventListener('scroll', clear, { passive: true });
  window.addEventListener('blur', clear);
  reducedMql.addEventListener('change', (e) => {
    if (e.matches) clear();
  });
  fineMql.addEventListener('change', (e) => {
    if (!e.matches) clear();
  });
}

export function setupRipple(): void {
  document.addEventListener(
    'click',
    (e) => {
      if (
        reducedMql.matches ||
        document.body.classList.contains('motion-disabled') ||
        !(e.target instanceof Element)
      ) {
        return;
      }
      const btn = e.target.closest<HTMLElement>('.btn, .copy-btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 2;
      const cx = e.detail === 0 ? r.width / 2 : e.clientX - r.left;
      const cy = e.detail === 0 ? r.height / 2 : e.clientY - r.top;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.width = ripple.style.height = `${d}px`;
      ripple.style.left = `${cx - d / 2}px`;
      ripple.style.top = `${cy - d / 2}px`;
      btn.append(ripple);

      let cleaned = false;
      let timer = 0;
      const cleanup = (): void => {
        if (cleaned) return;
        cleaned = true;
        if (timer) {
          window.clearTimeout(timer);
          timer = 0;
        }
        ripple.removeEventListener('animationend', cleanup);
        ripple.removeEventListener('animationcancel', cleanup);
        ripple.remove();
      };
      ripple.addEventListener('animationend', cleanup, { once: true });
      ripple.addEventListener('animationcancel', cleanup, { once: true });
      timer = window.setTimeout(cleanup, 650);
    },
    { passive: true },
  );
}
