import { describe, it, expect } from 'vitest'
import { gameReducer, initialState } from './gameReducer'
import { YEARS } from '../types'

const allSelected = (override: Record<number, number> = {}) => {
  const s: Record<number, number> = {}
  YEARS.forEach((y, i) => (s[y] = override[y] ?? i))
  return s
}

describe('gameReducer', () => {
  it('START 进入 2015 选歌页', () => {
    const s = gameReducer(initialState, { type: 'START' })
    expect(s.screen).toBe('select')
    expect(s.currentYear).toBe(2015)
  })

  it('SELECT 设置该年选中下标', () => {
    const s = gameReducer(initialState, { type: 'SELECT', year: 2015, index: 1 })
    expect(s.selections[2015]).toBe(1)
  })

  it('SELECT 同年再选覆盖原下标（回看改选）', () => {
    let s = gameReducer(initialState, { type: 'SELECT', year: 2017, index: 0 })
    s = gameReducer(s, { type: 'SELECT', year: 2017, index: 2 })
    expect(s.selections[2017]).toBe(2)
  })

  it('NEXT_YEAR 当年已选时前进一年', () => {
    let s = gameReducer(initialState, { type: 'START' })
    s = gameReducer(s, { type: 'SELECT', year: 2015, index: 0 })
    s = gameReducer(s, { type: 'NEXT_YEAR' })
    expect(s.currentYear).toBe(2016)
    expect(s.screen).toBe('select')
  })

  it('NEXT_YEAR 当年未选时不动', () => {
    const s = gameReducer({ ...initialState, screen: 'select' }, { type: 'NEXT_YEAR' })
    expect(s.currentYear).toBe(2015)
  })

  it('FINISH 在 2025 且 11 年全选时进入圈名页', () => {
    let s = { ...initialState, screen: 'select' as const, currentYear: 2025 as const, selections: allSelected() }
    s = gameReducer(s, { type: 'FINISH' })
    expect(s.screen).toBe('name')
  })

  it('FINISH 未全选时不动', () => {
    let s = { ...initialState, screen: 'select' as const, currentYear: 2025 as const, selections: { 2025: 0 } }
    s = gameReducer(s, { type: 'FINISH' })
    expect(s.screen).toBe('select')
  })

  it('JUMP_TO 跳到任意年并留在选歌页', () => {
    let s = gameReducer(initialState, { type: 'START' })
    s = gameReducer(s, { type: 'JUMP_TO', year: 2019 })
    expect(s.currentYear).toBe(2019)
    expect(s.screen).toBe('select')
  })

  it('SET_CIRCLE 设置圈名', () => {
    const s = gameReducer(initialState, { type: 'SET_CIRCLE', value: '青崖' })
    expect(s.circleName).toBe('青崖')
  })

  it('GENERATE 圈名非空且全选时进入展示页', () => {
    let s = { ...initialState, screen: 'name' as const, circleName: '青崖', selections: allSelected() }
    s = gameReducer(s, { type: 'GENERATE' })
    expect(s.screen).toBe('result')
  })

  it('GENERATE 圈名空时不进入展示页', () => {
    let s = { ...initialState, screen: 'name' as const, circleName: '  ', selections: allSelected() }
    s = gameReducer(s, { type: 'GENERATE' })
    expect(s.screen).toBe('name')
  })
})
