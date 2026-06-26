import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CoverImage from './CoverImage'

describe('CoverImage', () => {
  it('有 src 时渲染 img 并带 crossorigin', () => {
    render(<CoverImage src="https://x/y.jpg" alt="c" />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', 'https://x/y.jpg')
    expect(img).toHaveAttribute('crossorigin', 'anonymous')
  })

  it('src 为空时渲染占位', () => {
    const { container } = render(<CoverImage src="" alt="c" />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByTestId('cover-placeholder')).toBeInTheDocument()
  })

  it('img 加载失败时切换为占位', () => {
    const { container } = render(<CoverImage src="https://x/y.jpg" alt="c" />)
    fireEvent(screen.getByRole('img'), new Event('error'))
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByTestId('cover-placeholder')).toBeInTheDocument()
  })
})
