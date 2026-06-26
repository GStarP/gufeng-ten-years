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
  try {
    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: '#f5efe0',
      scale: 2,
    })
    const dataUrl = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = filename
    link.click()
  } finally {
    cbs.onDone?.()
  }
}
