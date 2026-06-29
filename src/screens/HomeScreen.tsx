interface Props {
  onStart: () => void;
}
export default function HomeScreen({ onStart }: Props) {
  return (
    <div className="screen home">
      <img
        className="home-title"
        src="/assets/home-title.png"
        alt="我的古风十年"
      />
      <p className="subtitle ornamented">选出当年最爱</p>
      <button className="btn-cinnabar" onClick={onStart}>
        开始
      </button>
    </div>
  );
}
