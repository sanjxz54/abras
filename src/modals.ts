/**
 * Accessible modal manager: z-index stacking, Tab/Shift+Tab focus trap,
 * Escape restore to origin, inert background isolation, mobile bottom-sheet
 * drag-down-to-dismiss (<= 640px), detail inspector, and manual copy fallback.
 */
import { copyToClipboard } from './clipboard';
import { closeFlyout, showToast, syncOverlayOpen } from './chrome';
import { closeLangMenu, t } from './i18n';
import { closeUxPopover } from './ux-settings';

export interface SpecDetail {
  id: string;
  tierBadge: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  codeLang?: string;
  codeSnippet?: string;
  boundaryNote?: string;
}

export interface ScreenshotModalItem {
  title: string;
  badge: string;
  caption: string;
  src: string;
  alt: string;
}

const MODAL_Z_BASE = 1100;
const FOCUSABLE_SELECTOR = [
  'button:not([disabled]):not([hidden]):not([inert])',
  'a[href]:not([hidden]):not([inert])',
  'input:not([disabled]):not([hidden]):not([inert]):not([type="hidden"])',
  'select:not([disabled]):not([hidden]):not([inert])',
  'textarea:not([disabled]):not([hidden]):not([inert])',
  '[tabindex]:not([tabindex="-1"]):not([disabled]):not([hidden]):not([inert])',
].join(', ');

const SHEET_MAX_WIDTH_QUERY = '(max-width: 640px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const SHEET_EXCLUDED_SELECTOR = '.code-strip__pre, #manual-copy-display';
const SHEET_VELOCITY_WINDOW_MS = 80;
const SHEET_MIN_DT_MS = 4;
const SHEET_MAX_VELOCITY = 3.0;
const SHEET_DISMISS_DISTANCE_PX = 96;
const SHEET_FLICK_MIN_DISTANCE_PX = 24;
const SHEET_FLICK_MIN_VELOCITY = 0.5;
const SHEET_OPACITY_RANGE_PX = 320;

const modalStack: HTMLElement[] = [];
const focusOrigins: Array<HTMLElement | null> = [];
const openRafs = new WeakMap<HTMLElement, number>();
const hideTimers = new WeakMap<HTMLElement, number>();
const copyResetTimers = new WeakMap<HTMLButtonElement, number>();

export function getTopModal(): HTMLElement | null {
  return modalStack.length > 0 ? modalStack[modalStack.length - 1] : null;
}

function resetSheetDragState(modal: HTMLElement): void {
  modal.style.opacity = '';
  const content = modal.querySelector<HTMLElement>('.modal-content');
  if (content) {
    content.style.transform = '';
    content.classList.remove('sheet-dragging');
  }
}

function syncModalStackLayers(): void {
  const topIdx = modalStack.length - 1;
  for (let i = 0; i < modalStack.length; i++) {
    const modal = modalStack[i];
    modal.style.zIndex = String(MODAL_Z_BASE + i);
    modal.inert = i !== topIdx;
  }
}

function cancelModalPendingFrames(modal: HTMLElement): void {
  const pendingRaf = openRafs.get(modal);
  if (pendingRaf !== undefined) {
    window.cancelAnimationFrame(pendingRaf);
    openRafs.delete(modal);
  }
  const pendingHide = hideTimers.get(modal);
  if (pendingHide !== undefined) {
    window.clearTimeout(pendingHide);
    hideTimers.delete(modal);
  }
}

function isUsableOrigin(el: HTMLElement | null): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  if (el.closest('[hidden], [inert]')) return false;
  const parentModal = el.closest<HTMLElement>('.modal-overlay');
  if (parentModal && parentModal.dataset.open !== '1') return false;
  return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
}

export function showModal(modal: HTMLElement, explicitOrigin?: HTMLElement | null): void {
  cancelModalPendingFrames(modal);

  const existingIdx = modalStack.lastIndexOf(modal);
  if (existingIdx !== -1) {
    const existingOrigin = focusOrigins[existingIdx] ?? null;
    const nextOrigin = explicitOrigin !== undefined ? explicitOrigin : existingOrigin;
    modalStack.splice(existingIdx, 1);
    focusOrigins.splice(existingIdx, 1);
    modalStack.push(modal);
    focusOrigins.push(nextOrigin);
  } else {
    const fallbackOrigin =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalStack.push(modal);
    focusOrigins.push(explicitOrigin !== undefined ? explicitOrigin : fallbackOrigin);
  }

  resetSheetDragState(modal);
  modal.dataset.open = '1';
  modal.hidden = false;
  syncModalStackLayers();
  syncOverlayOpen();

  const rafId = window.requestAnimationFrame(() => {
    openRafs.delete(modal);
    if (modal.dataset.open !== '1') return;
    modal.classList.add('visible');
    syncOverlayOpen();
    if (getTopModal() === modal) {
      modal.querySelector<HTMLElement>('.close-modal')?.focus({ preventScroll: true });
    }
  });
  openRafs.set(modal, rafId);
}

export function hideModal(modal: HTMLElement): void {
  if (modal.dataset.open !== '1') return;
  cancelModalPendingFrames(modal);

  modal.removeAttribute('data-open');
  modal.classList.remove('visible');
  modal.inert = true;

  const idx = modalStack.lastIndexOf(modal);
  let wasTop = false;
  let origin: HTMLElement | null = null;
  if (idx !== -1) {
    wasTop = idx === modalStack.length - 1;
    origin = focusOrigins[idx] ?? null;
    modalStack.splice(idx, 1);
    focusOrigins.splice(idx, 1);
    if (!wasTop && idx < focusOrigins.length) {
      const childOrigin = focusOrigins[idx];
      if (!childOrigin || modal.contains(childOrigin)) {
        focusOrigins[idx] = origin;
      }
    }
  }

  syncModalStackLayers();
  syncOverlayOpen();

  if (wasTop) {
    if (isUsableOrigin(origin)) {
      origin.focus({ preventScroll: true });
    } else {
      getTopModal()?.querySelector<HTMLElement>('.close-modal')?.focus({ preventScroll: true });
    }
  }

  hideTimers.set(
    modal,
    window.setTimeout(() => {
      hideTimers.delete(modal);
      if (modal.dataset.open !== '1') {
        modal.hidden = true;
        modal.classList.remove('visible');
        modal.style.zIndex = '';
        modal.inert = false;
        resetSheetDragState(modal);
      }
      syncOverlayOpen();
    }, 300),
  );
}

function isVisibleFocusable(el: HTMLElement): boolean {
  if (el.closest('[hidden], [inert]')) return false;
  if (el.getClientRects().length === 0) return false;
  const style = getComputedStyle(el);
  return style.visibility !== 'hidden' && style.display !== 'none';
}

function getFocusables(dialog: HTMLElement): HTMLElement[] {
  return Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    isVisibleFocusable,
  );
}

function handleEscape(e: KeyboardEvent): void {
  const top = getTopModal();
  if (top) {
    e.preventDefault();
    hideModal(top);
    return;
  }
  if (closeUxPopover(true) || closeLangMenu(true) || closeFlyout()) {
    e.preventDefault();
  }
}

function handleTabTrap(e: KeyboardEvent): void {
  const dialog = getTopModal();
  if (!dialog) return;
  const focusables = getFocusables(dialog);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !dialog.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------------------------------------------------------------------------
   Detail & manual copy modals
--------------------------------------------------------------------------- */

let currentModalSnippet = '';

export function openCopyFallbackModal(
  text: string,
  origin?: HTMLElement | null,
): void {
  const modal = document.getElementById('copy-fallback-modal');
  const display = document.getElementById('manual-copy-display');
  if (!(modal instanceof HTMLElement) || !(display instanceof HTMLElement)) return;
  display.textContent = text;
  showModal(modal, origin);
}

export function openDetailModal(
  detail: SpecDetail,
  origin?: HTMLElement | null,
): void {
  const modal = document.getElementById('detail-modal');
  const badge = document.getElementById('detail-modal-badge');
  const title = document.getElementById('detail-modal-title');
  const summary = document.getElementById('detail-modal-summary');
  const list = document.getElementById('detail-modal-highlights');
  const codeWrap = document.getElementById('detail-modal-code-wrap');
  const codeLang = document.getElementById('detail-modal-code-lang');
  const codeBody = document.getElementById('detail-modal-code-content');
  const noteEl = document.getElementById('detail-modal-note');
  const copyBtn = document.getElementById('detail-modal-copy');

  if (
    !(modal instanceof HTMLElement) ||
    !(title instanceof HTMLElement) ||
    !(summary instanceof HTMLElement) ||
    !(list instanceof HTMLElement)
  ) {
    return;
  }

  if (badge) badge.textContent = detail.tierBadge;
  title.textContent = detail.title;
  summary.textContent = detail.summary;

  const frag = document.createDocumentFragment();
  for (const item of detail.highlights) {
    const li = document.createElement('li');
    li.textContent = item;
    frag.append(li);
  }
  list.replaceChildren(frag);

  currentModalSnippet = detail.codeSnippet ?? '';
  if (codeWrap instanceof HTMLElement) {
    const hasSnippet = currentModalSnippet.length > 0;
    codeWrap.hidden = !hasSnippet;
    if (hasSnippet) {
      if (codeLang) codeLang.textContent = detail.codeLang ?? 'CLI / JSON';
      if (codeBody) codeBody.textContent = currentModalSnippet;
    }
  }
  if (copyBtn instanceof HTMLButtonElement) {
    copyBtn.hidden = currentModalSnippet.length === 0;
    copyBtn.classList.remove('copied');
    copyBtn.textContent = t('btn.copySnippet');
  }
  if (noteEl instanceof HTMLElement) {
    noteEl.hidden = !detail.boundaryNote;
    noteEl.textContent = detail.boundaryNote ?? '';
  }

  showModal(modal, origin);
}

export function openScreenshotModal(
  item: ScreenshotModalItem,
  trigger?: HTMLElement | null,
): void {
  const modal = document.getElementById('screenshot-modal');
  const badge = document.getElementById('screenshot-modal-badge');
  const title = document.getElementById('screenshot-modal-title');
  const img = document.getElementById('screenshot-modal-img');
  const caption = document.getElementById('screenshot-modal-caption');

  if (
    !(modal instanceof HTMLElement) ||
    !(title instanceof HTMLElement) ||
    !(img instanceof HTMLImageElement)
  ) {
    return;
  }

  if (badge) badge.textContent = item.badge;
  title.textContent = item.title;
  img.src = item.src;
  img.alt = item.alt;
  if (caption) caption.textContent = item.caption;

  showModal(modal, trigger);
}

function pulseFromElement(el: HTMLElement): void {
  const r = el.getBoundingClientRect();
  window.dispatchEvent(
    new CustomEvent('abras:pulse', {
      detail: { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 },
    }),
  );
}

async function copyWithFeedback(
  btn: HTMLButtonElement,
  text: string,
  getDefaultLabel: () => string,
): Promise<void> {
  if (!text) return;
  const prior = copyResetTimers.get(btn);
  if (prior !== undefined) {
    window.clearTimeout(prior);
    copyResetTimers.delete(btn);
  }
  const ok = await copyToClipboard(text);
  if (!ok) {
    openCopyFallbackModal(text, btn);
    return;
  }
  pulseFromElement(btn);
  btn.classList.add('copied');
  btn.textContent = t('btn.copied');
  showToast(t('toast.copied'), 'success');
  copyResetTimers.set(
    btn,
    window.setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = getDefaultLabel();
      copyResetTimers.delete(btn);
    }, 1800),
  );
}

/* ---------------------------------------------------------------------------
   Mobile bottom-sheet drag-down-to-dismiss (<= 640px)
--------------------------------------------------------------------------- */

interface DragSample {
  y: number;
  t: number;
}

function findTouch(list: TouchList, id: number): Touch | null {
  for (let i = 0; i < list.length; i += 1) {
    const touch = list.item(i);
    if (touch && touch.identifier === id) return touch;
  }
  return null;
}

function hasScrolledVerticalAncestor(target: Element, stopAt: HTMLElement): boolean {
  let node: Element | null = target;
  while (node) {
    if (node.scrollHeight > node.clientHeight + 1 && node.scrollTop > 0) return true;
    if (node === stopAt) break;
    node = node.parentElement;
  }
  return false;
}

function computeReleaseVelocity(samples: DragSample[], now: number): number {
  const cutoff = now - SHEET_VELOCITY_WINDOW_MS;
  let firstIdx = 0;
  while (firstIdx < samples.length && samples[firstIdx].t < cutoff) firstIdx += 1;
  if (samples.length - firstIdx < 2) return 0;
  const first = samples[firstIdx];
  const last = samples[samples.length - 1];
  const dt = last.t - first.t;
  if (dt < SHEET_MIN_DT_MS) return 0;
  return Math.max(0, Math.min(SHEET_MAX_VELOCITY, (last.y - first.y) / dt));
}

function setupBottomSheetDrag(overlay: HTMLElement): void {
  const content = overlay.querySelector<HTMLElement>(':scope > .modal-content');
  if (!content) return;
  const sheet = content;

  let activeTouchId: number | null = null;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let axisLocked = false;
  let lastOffsetY = 0;
  let samples: DragSample[] = [];

  function resetTracking(): void {
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchCancel);
    activeTouchId = null;
    axisLocked = false;
    lastOffsetY = 0;
    samples = [];
  }

  function springBack(): void {
    resetTracking();
    sheet.classList.remove('sheet-dragging');
    sheet.style.transform = '';
    overlay.style.opacity = '';
  }

  function onTouchMove(e: TouchEvent): void {
    if (activeTouchId === null) {
      resetTracking();
      return;
    }
    const touch = e.touches.length === 1 ? findTouch(e.touches, activeTouchId) : null;
    if (!touch || overlay !== getTopModal()) {
      if (axisLocked) springBack();
      else resetTracking();
      return;
    }

    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (!axisLocked) {
      if (dy > 10 && dy > Math.abs(dx) * 1.5) {
        axisLocked = true;
        sheet.classList.add('sheet-dragging');
        samples = [{ y: 0, t: startTime }];
      } else if (Math.abs(dx) > 10 || dy < -10) {
        resetTracking();
        return;
      } else {
        return;
      }
    }

    if (!e.cancelable) {
      springBack();
      return;
    }
    e.preventDefault();
    const offsetY = Math.max(0, dy);
    lastOffsetY = offsetY;
    sheet.style.transform = `translate3d(0, ${offsetY}px, 0)`;
    overlay.style.opacity = String(Math.max(0.2, 1 - offsetY / SHEET_OPACITY_RANGE_PX));

    const now = performance.now();
    samples.push({ y: offsetY, t: now });
    const cutoff = now - SHEET_VELOCITY_WINDOW_MS;
    while (samples.length > 2 && samples[0].t < cutoff) samples.shift();
  }

  function onTouchCancel(): void {
    if (axisLocked) springBack();
    else resetTracking();
  }

  function onTouchEnd(e: TouchEvent): void {
    if (activeTouchId === null) return;
    if (!findTouch(e.changedTouches, activeTouchId)) return;
    if (!axisLocked) {
      resetTracking();
      return;
    }

    const velocity = computeReleaseVelocity(samples, performance.now());
    const shouldDismiss =
      lastOffsetY > SHEET_DISMISS_DISTANCE_PX ||
      (lastOffsetY >= SHEET_FLICK_MIN_DISTANCE_PX && velocity > SHEET_FLICK_MIN_VELOCITY);
    if (!shouldDismiss) {
      springBack();
      return;
    }

    resetTracking();
    sheet.classList.remove('sheet-dragging');
    sheet.style.transform = 'translate3d(0, 100%, 0)';
    overlay.style.opacity = '';
    hideModal(overlay);
  }

  sheet.addEventListener(
    'touchstart',
    (e) => {
      if (activeTouchId !== null) {
        if (axisLocked) springBack();
        else resetTracking();
        return;
      }
      if (!window.matchMedia(SHEET_MAX_WIDTH_QUERY).matches) return;
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
      if (e.touches.length !== 1 || overlay !== getTopModal()) return;
      if (!(e.target instanceof Element)) return;

      const startedOnHandle =
        Boolean(e.target.closest('.modal-sheet-handle, .modal-header')) &&
        !e.target.closest('.close-modal');
      if (!startedOnHandle && e.target.closest(SHEET_EXCLUDED_SELECTOR)) return;
      if (!startedOnHandle && hasScrolledVerticalAncestor(e.target, sheet)) return;

      const touch = e.touches[0];
      activeTouchId = touch.identifier;
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = performance.now();
      axisLocked = false;
      lastOffsetY = 0;
      samples = [];

      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd, { passive: true });
      window.addEventListener('touchcancel', onTouchCancel, { passive: true });
    },
    { passive: true },
  );
}

export function setupModals(): void {
  document.querySelectorAll<HTMLElement>('.modal-overlay').forEach((overlay) => {
    overlay
      .querySelector<HTMLButtonElement>('.close-modal')
      ?.addEventListener('click', () => hideModal(overlay));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hideModal(overlay);
    });
    setupBottomSheetDrag(overlay);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') handleEscape(e);
    else if (e.key === 'Tab') handleTabTrap(e);
  });

  const detailCopyBtn = document.getElementById('detail-modal-copy');
  if (detailCopyBtn instanceof HTMLButtonElement) {
    detailCopyBtn.addEventListener('click', () => {
      void copyWithFeedback(detailCopyBtn, currentModalSnippet, () => t('btn.copySnippet'));
    });
  }

  const manualCopyBtn = document.getElementById('manual-copy-btn');
  const manualDisplay = document.getElementById('manual-copy-display');
  if (manualCopyBtn instanceof HTMLButtonElement && manualDisplay instanceof HTMLElement) {
    manualCopyBtn.addEventListener('click', () => {
      void copyWithFeedback(manualCopyBtn, manualDisplay.textContent ?? '', () => t('modal.copyAgain'));
    });
  }
}
