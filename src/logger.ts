/**
 * Dev-only console logger.
 *
 * Every function gates on `import.meta.env.DEV` and is marked pure in
 * `vite.config.ts`, so production builds strip all debug call sites.
 */

function now(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export function log(label: string, ...args: unknown[]): void {
  if (!import.meta.env.DEV) return;
  console.log('[abras]', now(), label, ...args);
}

export function logWarn(label: string, ...args: unknown[]): void {
  if (!import.meta.env.DEV) return;
  console.warn('[abras]', now(), label, ...args);
}

export function logError(label: string, ...args: unknown[]): void {
  if (!import.meta.env.DEV) return;
  console.error('[abras]', now(), label, ...args);
}
