interface Picked { title: string; artist: string }
interface Props {
  picked: Picked | null
  isLast: boolean
  canAdvance: boolean
  onNext: () => void
  onFinish: () => void
}
export default function SelectionBar({ picked, isLast, canAdvance, onNext, onFinish }: Props) {
  return (
    <div className="sel-bar">
      <span className={`picked${picked ? '' : ' empty'}`}>
        {picked ? `${picked.title} — ${picked.artist}` : '请选择你最爱的一首'}
      </span>
      <button
        className="btn-cinnabar"
        disabled={!canAdvance}
        onClick={isLast ? onFinish : onNext}
      >
        {isLast ? '完成' : '下一年'}
      </button>
    </div>
  )
}
