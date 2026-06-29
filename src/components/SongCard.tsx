import type { Song } from '../types'
import CoverImage from './CoverImage'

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
    </div>
  )
}
