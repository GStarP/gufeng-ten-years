import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SongCard from './SongCard'

const song = { title: '牵丝戏', artist: '银临', cover: 'https://x/c.jpg', preview: 'https://music/x' }

describe('SongCard', () => {
  it('渲染歌名与歌手', () => {
    render(<SongCard song={song} selected={false} onSelect={() => {}} />)
    expect(screen.getByText('牵丝戏')).toBeInTheDocument()
    expect(screen.getByText('银临')).toBeInTheDocument()
  })

  it('点卡片触发 onSelect', async () => {
    const onSelect = vi.fn()
    render(<SongCard song={song} selected={false} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('牵丝戏'))
    expect(onSelect).toHaveBeenCalled()
  })

  it('不渲染播放入口', () => {
    render(<SongCard song={song} selected={false} onSelect={() => {}} />)
    expect(screen.queryByLabelText('播放')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('selected 时不再出现印章', () => {
    render(<SongCard song={song} selected={true} onSelect={() => {}} />)
    expect(screen.queryByLabelText('已选')).not.toBeInTheDocument()
  })
})
