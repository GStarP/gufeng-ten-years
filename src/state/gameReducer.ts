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
  | { type: 'NEXT_YEAR' }
  | { type: 'FINISH' }
  | { type: 'JUMP_TO'; year: Year }
  | { type: 'SET_CIRCLE'; value: string }
  | { type: 'GENERATE' };

export const initialState: GameState = {
  screen: 'home',
  currentYear: 2015,
  selections: {},
  circleName: '',
};

const allSelected = (s: Selections): boolean => YEARS.every((y) => s[y] !== undefined);

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START':
      return { ...state, screen: 'select', currentYear: 2015 };
    case 'SELECT':
      return { ...state, selections: { ...state.selections, [action.year]: action.index } };
    case 'NEXT_YEAR': {
      if (state.selections[state.currentYear] === undefined) return state;
      if (state.currentYear >= 2025) return state;
      return { ...state, currentYear: (state.currentYear + 1) as Year };
    }
    case 'FINISH':
      if (state.currentYear === 2025 && allSelected(state.selections)) return { ...state, screen: 'name' };
      return state;
    case 'JUMP_TO':
      return { ...state, screen: 'select', currentYear: action.year };
    case 'SET_CIRCLE':
      return { ...state, circleName: action.value };
    case 'GENERATE':
      if (state.circleName.trim() !== '' && allSelected(state.selections)) return { ...state, screen: 'result' };
      return state;
    default:
      return state;
  }
}
