import { describe, it, expect, vi } from 'vitest'
import { exportElementImage } from './exportElementImage'

vi.mock('html2canvas', () => ({
  default: vi.fn(() => Promise.resolve({ toDataURL: () => 'data:image/png;base64,xxx' })),
}))

describe('exportElementImage', () => {
  it('调用 onLoading 与 onDone，并触发下载点击', async () => {
    const onLoading = vi.fn()
    const onDone = vi.fn()
    const el = document.createElement('div')
    const clickSpy = vi.fn()
    vi.spyOn(document, 'createElement').mockImplementation(((tag: string) => {
      if (tag === 'a') return { click: clickSpy, href: '', download: '' } as unknown as HTMLAnchorElement
      return el
    }) as typeof document.createElement)

    await exportElementImage(el, 'gufeng.png', { onLoading, onDone })

    expect(onLoading).toHaveBeenCalled()
    expect(clickSpy).toHaveBeenCalled()
    expect(onDone).toHaveBeenCalled()
    vi.restoreAllMocks()
  })
})
