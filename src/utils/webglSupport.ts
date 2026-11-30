export interface WebGLCapabilities {
  supported: boolean;
  isSoftwareGl: boolean;
  isLowPower: boolean;
}

/**
 * Probes WebGL2/WebGL1 availability and checks the GPU renderer string for
 * software rasterizers (SwiftShader, llvmpipe, WARP) per Three.js skill guidance.
 */
export function detectWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false, isLowPower: true };
  }

  let canvas: HTMLCanvasElement | null = null;
  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;

  try {
    canvas = document.createElement('canvas');
    gl =
      (canvas.getContext('webgl2', { powerPreference: 'high-performance' }) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      return { supported: false, isSoftwareGl: false, isLowPower: true };
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

    const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 4;
    const memory =
      typeof navigator !== 'undefined' && 'deviceMemory' in navigator
        ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4)
        : 4;
    const isLowPower = cores <= 2 || memory <= 1;

    gl.getExtension('WEBGL_lose_context')?.loseContext();

    return {
      supported: true,
      isSoftwareGl,
      isLowPower,
    };
  } catch {
    return { supported: false, isSoftwareGl: false, isLowPower: true };
  }
}
