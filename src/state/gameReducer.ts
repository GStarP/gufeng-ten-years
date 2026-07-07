import { YEARS } from '../types'
import type { Year, Selections } from '../types'

export type Screen = 'home' | 'select' | 'name' | 'result';

export interface GameState {
  screen: Screen;
  currentYear: Year;
  selections: Selections;
  circleName: string;
}

export type Action =
  | { type: 'START' }
  | { type: 'SELECT'; year: Year; index: number }
  | { type: 'ADVANCE' }
  | { type: 'JUMP_TO'; year: Year }
  | { type: 'SET_CIRCLE'; value: string }
  | { type: 'GENERATE' }
  | { type: 'DEBUG_SET_STATE'; state: GameState };

export const initialState: GameState = {
  screen: 'home',
  currentYear: YEARS[0],
  selections: {},
  circleName: '',
};

const allSelected = (s: Selections): boolean => YEARS.every((y) => s[y] !== undefined);

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START':
      return { ...state, screen: 'select', currentYear: YEARS[0] };
    case 'SELECT':
      return { ...state, selections: { ...state.selections, [action.year]: action.index } };
    case 'ADVANCE': {
      if (state.selections[state.currentYear] === undefined) return state;
      const next = YEARS.find((y) => state.selections[y] === undefined);
      if (next === undefined) return { ...state, screen: 'name' };
      return { ...state, currentYear: next };
    }
    case 'JUMP_TO':
      return { ...state, screen: 'select', currentYear: action.year };
    case 'SET_CIRCLE':
      return { ...state, circleName: action.value };
    case 'GENERATE':
      if (state.circleName.trim() !== '' && allSelected(state.selections)) return { ...state, screen: 'result' };
      return state;
    case 'DEBUG_SET_STATE':
      return action.state;
    default:
      return state;
  }
}
