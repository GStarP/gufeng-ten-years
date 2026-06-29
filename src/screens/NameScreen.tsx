import type { Game } from '../state/useGame'
interface Props {
  game: Game
}
export default function NameScreen({ game }: Props) {
  const { state, setCircle, generate } = game
  const valid = state.circleName.trim() !== ''
  return (
    <div className="screen name-page">
      <p className="subtitle ornamented">输入圈名</p>
      <input
        className="name-input"
        aria-label="圈名"
        value={state.circleName}
        onChange={(e) => setCircle(e.target.value)}
        maxLength={12}
      />
      <button className="btn-cinnabar" disabled={!valid} onClick={generate}>
        验讫
      </button>
    </div>
  )
}
