import type { Song } from '../types'
import CoverImage from './CoverImage'
import SealStamp from './SealStamp'

interface Props {
  song: Song
  selected: boolean
  onSelect: () => void
}

export default function SongCard({ song, selected, onSelect }: Props) {
  return (
    <div
      className={`song-card${selected ? ' selected' : ''}`}
      onClick={onSelect}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } }}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
    >
      <CoverImage src={song.cover} alt={`${song.title} 封面`} className="thumb" />
      <div className="meta">
        <div className="title">{song.title}</div>
        <div className="artist">{song.artist}</div>
      </div>
      <a
        className="play"
        href={song.preview}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="播放"
        onClick={(e) => e.stopPropagation()}
      >
        ▶
      </a>
      {selected && <SealStamp />}
    </div>
  )
}
