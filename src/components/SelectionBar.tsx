interface Picked { title: string; artist: string }
interface Props {
  picked: Picked | null
  disabled: boolean
  advanceLabel: string
  onAdvance: () => void
}
export default function SelectionBar({ picked, disabled, advanceLabel, onAdvance }: Props) {
  return (
    <div className="sel-bar">
      <span className={`picked${picked ? '' : ' empty'}`}>
        {picked ? `${picked.title} — ${picked.artist}` : '请选择你最爱的一首'}
      </span>
      <button className="btn-cinnabar" disabled={disabled} onClick={onAdvance}>
        {advanceLabel}
      </button>
    </div>
  )
}
