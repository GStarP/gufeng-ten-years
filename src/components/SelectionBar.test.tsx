import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SelectionBar from './SelectionBar'

const picked = { title: '牵丝戏', artist: '银临', cover: 'https://x/c.jpg' }

describe('SelectionBar', () => {
  it('未选时显示提示且按钮禁用', () => {
    render(<SelectionBar picked={null} disabled={true} advanceLabel="继续" onAdvance={() => {}} />)
    expect(screen.getByText('那年你最爱的是')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '继续' })).toBeDisabled()
  })

  it('已选时显示封面、歌名和歌手', () => {
    render(<SelectionBar picked={picked} disabled={false} advanceLabel="继续" onAdvance={() => {}} />)
    expect(screen.getByRole('img', { name: '牵丝戏 封面' })).toHaveAttribute('src', 'https://x/c.jpg')
    expect(screen.getByText('牵丝戏')).toBeInTheDocument()
    expect(screen.getByText('银临')).toBeInTheDocument()
  })

  it('未全选时按钮为 继续，点击触发 onAdvance', async () => {
    const onAdvance = vi.fn()
    render(<SelectionBar picked={picked} disabled={false} advanceLabel="继续" onAdvance={onAdvance} />)
    await userEvent.click(screen.getByRole('button', { name: '继续' }))
    expect(onAdvance).toHaveBeenCalled()
  })

  it('全选时按钮为 完成 且可用，点击触发 onAdvance', async () => {
    const onAdvance = vi.fn()
    render(<SelectionBar picked={picked} disabled={false} advanceLabel="完成" onAdvance={onAdvance} />)
    const btn = screen.getByRole('button', { name: '完成' })
    expect(btn).not.toBeDisabled()
    await userEvent.click(btn)
    expect(onAdvance).toHaveBeenCalled()
  })
})
