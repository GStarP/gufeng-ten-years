import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SelectionBar from './SelectionBar'

const picked = { title: '牵丝戏', artist: '银临' }

describe('SelectionBar', () => {
  it('未选时显示提示且按钮禁用', () => {
    render(<SelectionBar picked={null} isLast={false} canAdvance={false} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByText('请选择你最爱的一首')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '下一年' })).toBeDisabled()
  })

  it('已选时显示 歌名—歌手', () => {
    render(<SelectionBar picked={picked} isLast={false} canAdvance={true} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByText('牵丝戏 — 银临')).toBeInTheDocument()
  })

  it('非末年按钮为 下一年，点击触发 onNext', async () => {
    const onNext = vi.fn()
    render(<SelectionBar picked={picked} isLast={false} canAdvance={true} onNext={onNext} onFinish={() => {}} />)
    const btn = screen.getByRole('button', { name: '下一年' })
    await userEvent.click(btn)
    expect(onNext).toHaveBeenCalled()
  })

  it('末年按钮为 完成，canAdvance=false 时禁用', () => {
    render(<SelectionBar picked={picked} isLast={true} canAdvance={false} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByRole('button', { name: '完成' })).toBeDisabled()
  })

  it('末年且 canAdvance=true 点击触发 onFinish', async () => {
    const onFinish = vi.fn()
    render(<SelectionBar picked={picked} isLast={true} canAdvance={true} onNext={() => {}} onFinish={onFinish} />)
    await userEvent.click(screen.getByRole('button', { name: '完成' }))
    expect(onFinish).toHaveBeenCalled()
  })
})
