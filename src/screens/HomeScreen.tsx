interface Props {
  onStart: () => void
}
export default function HomeScreen({ onStart }: Props) {
  return (
    <div className="home">
      <h1>我与古风<br />十年人间</h1>
      <p className="subtitle">选出那年最爱的那首</p>
      <button className="btn-cinnabar" onClick={onStart}>开始</button>
    </div>
  )
}
