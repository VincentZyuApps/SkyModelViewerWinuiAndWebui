export type WebDiagnosticsInput = {
  version: string
  userAgent: string
  platform: string
  uiLocale: string
  browserLanguage: string
  screen: { width: number; height: number; availableWidth: number; availableHeight: number }
  viewport: { width: number; height: number; devicePixelRatio: number }
  panel: { width: number; height: number }
  canvas: { width: number; height: number }
  renderer: { api: string; vendor: string; adapter: string; outputColorSpace: string; mode: string }
}

export function formatWebDiagnostics(input: WebDiagnosticsInput): string {
  return [
    `Sky Model Viewer ${input.version} (WebUI)`,
    `Browser: ${input.userAgent}`,
    `Platform: ${input.platform || 'N/A'}`,
    `UI language: ${input.uiLocale || 'N/A'}`,
    `Browser language: ${input.browserLanguage || 'N/A'}`,
    `Screen (CSS px): ${input.screen.width} x ${input.screen.height} (available ${input.screen.availableWidth} x ${input.screen.availableHeight})`,
    `Window (CSS px): ${input.viewport.width} x ${input.viewport.height}`,
    `Device pixel ratio: ${input.viewport.devicePixelRatio}`,
    `Preview panel (CSS px): ${input.panel.width} x ${input.panel.height}`,
    `Canvas drawing buffer (px): ${input.canvas.width} x ${input.canvas.height}`,
    `WebGL: ${input.renderer.api}`,
    `WebGL vendor: ${input.renderer.vendor}`,
    `WebGL renderer: ${input.renderer.adapter}`,
    `Output color space: ${input.renderer.outputColorSpace}`,
    `Render mode: ${input.renderer.mode}`,
  ].join('\n')
}
