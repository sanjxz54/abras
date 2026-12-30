/**
 * Shared WebGPU bootstrap with clean device-loss reporting and canvas recovery.
 * Every visual effect falls back gracefully to WebGL1 or Canvas2D when WebGPU
 * is unavailable or loses its device.
 */
import { log, logError } from './logger';

export interface TryInitWebGPUOptions {
  onLost?: (reason: string, info: GPUDeviceLostInfo) => void;
  onUncapturedError?: (error: GPUError) => void;
}

export interface GpuCtx {
  device: GPUDevice;
  context: GPUCanvasContext;
  format: GPUTextureFormat;
  onLost?: (reason: string, info: GPUDeviceLostInfo) => void;
  onUncapturedError?: (error: GPUError) => void;
}

const webgpuTouched = new WeakSet<HTMLCanvasElement>();

export function canvasTouchedWebGPU(canvas: HTMLCanvasElement): boolean {
  return webgpuTouched.has(canvas);
}

export async function tryInitWebGPU(
  canvas: HTMLCanvasElement,
  options?: TryInitWebGPUOptions,
): Promise<GpuCtx | null> {
  let device: GPUDevice | null = null;
  try {
    if (!('gpu' in navigator)) {
      log('WebGPU', 'navigator.gpu not available');
      return null;
    }
    const gpu = navigator.gpu as GPU;
    const adapter = await gpu.requestAdapter({ powerPreference: 'low-power' });
    if (!adapter) {
      log('WebGPU', 'no adapter found');
      return null;
    }
    device = await adapter.requestDevice();
    webgpuTouched.add(canvas);
    const context = canvas.getContext('webgpu') as GPUCanvasContext | null;
    if (!context) {
      log('WebGPU', 'getContext("webgpu") failed');
      try {
        device.destroy();
      } catch {
        /* already lost */
      }
      return null;
    }
    const format = gpu.getPreferredCanvasFormat();
    context.configure({ device, format, alphaMode: 'premultiplied' });
    log('WebGPU', 'context configured (format: %s)', format);

    let onLostCb = options?.onLost;
    let onUncapturedErrorCb = options?.onUncapturedError;
    let lostInfo: GPUDeviceLostInfo | null = null;
    let lostNotified = false;

    const ctx: GpuCtx = {
      device,
      format,
      context,
      get onLost() {
        return onLostCb;
      },
      set onLost(cb: ((reason: string, info: GPUDeviceLostInfo) => void) | undefined) {
        onLostCb = cb;
        if (cb && lostInfo && !lostNotified) {
          lostNotified = true;
          cb(lostInfo.reason, lostInfo);
        }
      },
      get onUncapturedError() {
        return onUncapturedErrorCb;
      },
      set onUncapturedError(cb: ((error: GPUError) => void) | undefined) {
        onUncapturedErrorCb = cb;
      },
    };

    device.addEventListener('uncapturederror', (event) => {
      logError('WebGPU', 'uncaptured error: %s', event.error.message);
      onUncapturedErrorCb?.(event.error);
    });

    device.lost
      .then((info) => {
        if (info.reason === 'destroyed') return;
        logError('WebGPU', 'device lost: %s (%s)', info.reason, info.message);
        lostInfo = info;
        if (onLostCb && !lostNotified) {
          lostNotified = true;
          onLostCb(info.reason, info);
        }
      })
      .catch(() => {
        /* lost promise should not reject */
      });

    return ctx;
  } catch (e) {
    logError('WebGPU', 'exception during init', e);
    if (device) {
      try {
        device.destroy();
      } catch {
        /* already lost */
      }
    }
    return null;
  }
}

/**
 * A canvas that previously acquired a 'webgpu' context cannot switch to 2D or
 * WebGL in place; clone and replace when connected.
 */
export function recreateCanvas(old: HTMLCanvasElement): HTMLCanvasElement {
  if (!old.isConnected) return old;
  const fresh = old.cloneNode(false) as HTMLCanvasElement;
  old.replaceWith(fresh);
  return fresh;
}
