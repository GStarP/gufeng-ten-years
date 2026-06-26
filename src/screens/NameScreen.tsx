import type { Game } from '../state/useGame'
interface Props {
  game: Game
}
export default function NameScreen({ game }: Props) {
  const { state, setCircle, generate } = game
  const valid = state.circleName.trim() !== ''
  return (
    <div className="name-page">
      <p className="subtitle">取你的古风圈名</p>
      <input
        className="name-input"
        value={state.circleName}
        onChange={(e) => setCircle(e.target.value)}
        placeholder="请输入古风圈名"
        maxLength={12}
      />
      <button className="btn-cinnabar" disabled={!valid} onClick={generate}>
        生成分享图
      </button>
    </div>
  )
}
