import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import HomeScreen from './HomeScreen'
import NameScreen from './NameScreen'
import ResultScreen from './ResultScreen'
import YearAxis from '../components/YearAxis'
import type { Game } from '../state/useGame'
import { YEARS } from '../types'
import songs from '../data/songs.json'

const baseGame = {
  state: {
    screen: 'name',
    currentYear: 2015,
    selections: {},
    circleName: '',
  },
  start: vi.fn(),
  select: vi.fn(),
  advance: vi.fn(),
  jumpTo: vi.fn(),
  setCircle: vi.fn(),
  generate: vi.fn(),
  songs,
} as unknown as Game

describe('design implementation contract', () => {
  it('home screen uses the provided title asset and start button copy', () => {
    render(<HomeScreen onStart={() => {}} />)

    expect(screen.getByRole('img', { name: '我的古风十年' })).toHaveAttribute(
      'src',
      '/assets/home-title.png',
    )
    expect(screen.getByText('选出那年最爱的那首')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '开始' })).toHaveClass('btn-cinnabar')
  })

  it('name screen follows the final copy and has no placeholder', () => {
    render(<NameScreen game={baseGame} />)

    expect(screen.getByText('输入圈名')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).not.toHaveAttribute('placeholder')
    expect(screen.getByRole('button', { name: '验讫' })).toBeDisabled()
  })

  it('year axis renders the selected-year corner asset around the current year', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{ 2015: 0 }} onJump={() => {}} />)

    const currentYear = screen.getByRole('tab', { name: '2017' })
    const corners = within(currentYear).getAllByAltText('')
    expect(corners).toHaveLength(2)
    expect(corners[0]).toHaveAttribute('src', '/assets/year-selected-corner.png')
  })

  it('result screen uses the de badge and divider assets', () => {
    const game = {
      ...baseGame,
      state: {
        ...baseGame.state,
        screen: 'result',
        circleName: '青崖',
        selections: Object.fromEntries(YEARS.map((year) => [year, 0])),
      },
    } as unknown as Game

    render(<ResultScreen game={game} />)

    expect(screen.getByRole('img', { name: '的' })).toHaveAttribute('src', '/assets/de-badge.png')
    expect(screen.getByRole('img', { name: '分隔线' })).toHaveAttribute(
      'src',
      '/assets/result-divider.png',
    )
    expect(screen.getByRole('button', { name: '保存为图片' })).toHaveClass('btn-save')
  })
})
