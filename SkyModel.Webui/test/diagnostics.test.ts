import { describe, expect, it } from 'vitest'
import { formatWebDiagnostics } from '../src/diagnostics'

describe('browser diagnostics', () => {
  it('formats browser, display and WebGL information in a readable block', () => {
    const text = formatWebDiagnostics({
      version: '0.5.2-rc.1',
      userAgent: 'Mozilla/5.0 Test Browser',
      platform: 'Win32',
      uiLocale: 'zh-CN',
      browserLanguage: 'zh-CN',
      screen: { width: 2560, height: 1440, availableWidth: 2560, availableHeight: 1392 },
      viewport: { width: 1600, height: 900, devicePixelRatio: 1.25 },
      panel: { width: 1200, height: 600 },
      canvas: { width: 1500, height: 750 },
      renderer: {
        api: 'WebGL 2.0',
        vendor: 'Google Inc. (Test)',
        adapter: 'ANGLE (Test Renderer)',
        outputColorSpace: 'srgb',
        mode: 'triple-x',
      },
    })
    expect(text.split('\n')).toEqual([
      'Sky Model Viewer 0.5.2-rc.1 (WebUI)',
      'Browser: Mozilla/5.0 Test Browser',
      'Platform: Win32',
      'UI language: zh-CN',
      'Browser language: zh-CN',
      'Screen (CSS px): 2560 x 1440 (available 2560 x 1392)',
      'Window (CSS px): 1600 x 900',
      'Device pixel ratio: 1.25',
      'Preview panel (CSS px): 1200 x 600',
      'Canvas drawing buffer (px): 1500 x 750',
      'WebGL: WebGL 2.0',
      'WebGL vendor: Google Inc. (Test)',
      'WebGL renderer: ANGLE (Test Renderer)',
      'Output color space: srgb',
      'Render mode: triple-x',
    ])
  })

  it('uses N/A for empty platform and language fields', () => {
    const text = formatWebDiagnostics({
      version: '0.0.0',
      userAgent: 'UA',
      platform: '',
      uiLocale: '',
      browserLanguage: '',
      screen: { width: 1, height: 2, availableWidth: 1, availableHeight: 2 },
      viewport: { width: 3, height: 4, devicePixelRatio: 1 },
      panel: { width: 5, height: 6 },
      canvas: { width: 5, height: 6 },
      renderer: { api: 'WebGL 1.0', vendor: 'V', adapter: 'R', outputColorSpace: 'srgb', mode: 'white' },
    })
    expect(text).toContain('Platform: N/A')
    expect(text).toContain('UI language: N/A')
    expect(text).toContain('Browser language: N/A')
  })
})
