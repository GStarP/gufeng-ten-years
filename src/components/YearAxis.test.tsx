import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import YearAxis from './YearAxis'
import { YEARS } from '../types'

describe('YearAxis', () => {
  it('渲染全部年份', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText('2015')).toBeInTheDocument()
    expect(screen.getByText('2025')).toBeInTheDocument()
  })

  it('当前年有 current 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText('2017')).toHaveClass('current')
  })

  it('已选年带 done 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{ 2015: 0 }} onJump={() => {}} />)
    expect(screen.getByText('2015')).toHaveClass('done')
  })

  it('点击某年触发 onJump', async () => {
    const onJump = vi.fn()
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={onJump} />)
    await userEvent.click(screen.getByText('2019'))
    expect(onJump).toHaveBeenCalledWith(2019)
  })
})
