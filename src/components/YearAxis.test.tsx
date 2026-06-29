import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import YearAxis from './YearAxis'
import { YEARS } from '../types'

describe('YearAxis', () => {
  it('渲染全部年份', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText(String(YEARS[0]))).toBeInTheDocument()
    expect(screen.getByText(String(YEARS[YEARS.length - 1]))).toBeInTheDocument()
  })

  it('当前年有 current 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText('2017')).toHaveClass('current')
  })

  it('已选年带 done 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{ 2015: 0 }} onJump={() => {}} />)
    expect(screen.getByText('2015')).toHaveClass('done')
  })

  it('当前且已选年份同时保留 current 和 done 状态', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{ 2017: 0 }} onJump={() => {}} />)
    expect(screen.getByText('2017')).toHaveClass('current')
    expect(screen.getByText('2017')).toHaveClass('done')
  })

  it('点击某年触发 onJump', async () => {
    const onJump = vi.fn()
    const targetYear = 2018
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={onJump} />)
    await userEvent.click(screen.getByText(String(targetYear)))
    expect(onJump).toHaveBeenCalledWith(targetYear)
  })

  it('当前年份变化时滚动到中间', () => {
    const scrollIntoView = vi.fn()
    const originalScrollIntoView = HTMLElement.prototype.scrollIntoView
    HTMLElement.prototype.scrollIntoView = scrollIntoView

    try {
      const { rerender } = render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)

      expect(scrollIntoView).toHaveBeenLastCalledWith({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      })

      rerender(<YearAxis years={YEARS} current={2018} selectedYears={{}} onJump={() => {}} />)

      expect(scrollIntoView).toHaveBeenLastCalledWith({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      })
    } finally {
      HTMLElement.prototype.scrollIntoView = originalScrollIntoView
    }
  })
})
