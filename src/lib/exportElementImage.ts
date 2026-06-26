import html2canvas from 'html2canvas'

interface Callbacks {
  onLoading?: () => void
  onDone?: () => void
}

export async function exportElementImage(
  element: HTMLElement,
  filename: string,
  cbs: Callbacks = {},
): Promise<void> {
  cbs.onLoading?.()
  const orig = {
    height: element.style.height,
    overflow: element.style.overflow,
    maxHeight: element.style.maxHeight,
    flex: element.style.flex,
  }
  try {
    element.style.flex = 'none'
    element.style.height = 'auto'
    element.style.maxHeight = 'none'
    element.style.overflow = 'visible'
    await new Promise((r) => setTimeout(r, 0))
    const full = element.scrollHeight
    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: '#f5efe0',
      scale: 2,
      height: full,
      windowHeight: full,
    })
    const dataUrl = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = filename
    link.click()
  } finally {
    element.style.height = orig.height
    element.style.overflow = orig.overflow
    element.style.maxHeight = orig.maxHeight
    element.style.flex = orig.flex
    cbs.onDone?.()
  }
}
