import { useReducer, useCallback } from 'react'
import { gameReducer, initialState } from './gameReducer'
import type { Year, SongMap } from '../types'
import songsData from '../data/songs.json'

export const songs = songsData as SongMap

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const start = useCallback(() => dispatch({ type: 'START' }), [])
  const select = useCallback((year: Year, index: number) => dispatch({ type: 'SELECT', year, index }), [])
  const nextYear = useCallback(() => dispatch({ type: 'NEXT_YEAR' }), [])
  const finish = useCallback(() => dispatch({ type: 'FINISH' }), [])
  const jumpTo = useCallback((year: Year) => dispatch({ type: 'JUMP_TO', year }), [])
  const setCircle = useCallback((value: string) => dispatch({ type: 'SET_CIRCLE', value }), [])
  const generate = useCallback(() => dispatch({ type: 'GENERATE' }), [])
  return { state, start, select, nextYear, finish, jumpTo, setCircle, generate, songs }
}

export type Game = ReturnType<typeof useGame>
