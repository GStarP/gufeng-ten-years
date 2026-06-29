import CoverImage from "./CoverImage";

interface Picked {
  title: string;
  artist: string;
  cover: string;
}
interface Props {
  picked: Picked | null;
  disabled: boolean;
  advanceLabel: string;
  onAdvance: () => void;
}
export default function SelectionBar({
  picked,
  disabled,
  advanceLabel,
  onAdvance,
}: Props) {
  return (
    <div className="sel-bar">
      {picked ? (
        <div className="picked picked-song">
          <CoverImage
            src={picked.cover}
            alt={`${picked.title} 封面`}
            className="picked-cover"
          />
          <div className="picked-meta">
            <div className="picked-title">{picked.title}</div>
            <div className="picked-artist">{picked.artist}</div>
          </div>
        </div>
      ) : (
        <span className="picked empty">这一年你最爱的是</span>
      )}
      <button className="btn-cinnabar" disabled={disabled} onClick={onAdvance}>
        {advanceLabel}
      </button>
    </div>
  );
}
